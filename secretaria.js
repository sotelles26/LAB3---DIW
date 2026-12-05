const estadoSec = {
    perfil: null,
    semestre: null,
    cursos: [],
    ofertas: [],
    professores: [],
    usuarios: [],
    busca: ''
};

async function initSecretaria() {
    const perfil = await exigirLogin();
    if (!perfil) return;
    if (perfil.role !== 'secretaria') {
        location.href = PAGINA_INICIAL[perfil.role] || 'login.html';
        return;
    }
    estadoSec.perfil = perfil;

    const { data: sem, error: errSem } = await sb.from('semestres')
        .select('*')
        .order('id', { ascending: false })
        .limit(1)
        .maybeSingle();

    if (errSem || !sem) {
        alert('Nenhum semestre encontrado na tabela semestres.');
        return;
    }
    estadoSec.semestre = sem;

    document.getElementById('titulo-semestre').textContent = `SECRETARIA ACADÊMICA / ${sem.ano}.${sem.periodo}`;
    document.getElementById('prazo-semestre').textContent =
        `${formatarData(sem.inicio_matricula)} a ${formatarData(sem.fim_matricula)}`;

    await Promise.all([carregarCursos(), carregarPerfis(), carregarOfertas()]);
    atualizarEstadoSemestreUI();

    document.getElementById('busca-disciplina').addEventListener('input', e => {
        estadoSec.busca = e.target.value.toLowerCase();
        renderizarOfertas();
    });

    document.getElementById('form-cadastrar-disciplina').addEventListener('submit', cadastrarDisciplina);
    document.getElementById('btn-encerrar-periodo').addEventListener('click', encerrarPeriodo);
    document.getElementById('btn-reabrir').addEventListener('click', reabrirPeriodo);

    document.querySelectorAll('.ul a').forEach(link => {
        link.addEventListener('click', () => {
            document.querySelectorAll('.ul a').forEach(a => a.classList.remove('ativa'));
            link.classList.add('ativa');
        });
    });
}

function formatarData(iso) {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/\./g, '');
}

async function carregarCursos() {
    const { data } = await sb.from('cursos').select('id, nome').order('id');
    estadoSec.cursos = data || [];
}

async function carregarPerfis() {
    const { data, error } = await sb.from('profiles')
        .select('id, nome, email, role, curso_id')
        .order('nome');

    if (error) { console.error(error); return; }

    estadoSec.usuarios = data || [];
    estadoSec.professores = estadoSec.usuarios.filter(u => u.role === 'professor');

    const selectProf = document.getElementById('disc-professor');
    selectProf.innerHTML = '<option value="">Selecione um professor...</option>' +
        estadoSec.professores.map(p => `<option value="${p.id}">${esc(p.nome)}</option>`).join('');

    renderizarUsuarios();
}

async function carregarOfertas() {
    const { data, error } = await sb.from('vw_ofertas_detalhe')
        .select('*')
        .eq('semestre_id', estadoSec.semestre.id)
        .order('codigo');

    if (error) {
        alert('Erro ao carregar ofertas: ' + error.message);
        return;
    }

    estadoSec.ofertas = data || [];
    renderizarOfertas();
}

function renderizarOfertas() {
    const filtro = estadoSec.busca;
    const visiveis = estadoSec.ofertas.filter(o =>
        !filtro || [o.codigo, o.disciplina, o.professor].some(v => (v || '').toLowerCase().includes(filtro))
    );

    const aptas = estadoSec.ofertas.filter(o => o.inscritos >= (o.min_alunos || 3)).length;
    const risco = estadoSec.ofertas.length - aptas;

    document.getElementById('cnt-ofertadas').textContent = estadoSec.ofertas.length;
    document.getElementById('cnt-aptas').textContent = aptas;
    document.getElementById('cnt-risco').textContent = risco;
    document.getElementById('resumo-fechamento').textContent =
        `${aptas} turma(s) serão ativadas e ${risco} turma(s) serão canceladas`;

    document.getElementById('grade-disciplinas').innerHTML = visiveis.map(o => {
        const min = o.min_alunos || 3;
        const pct = Math.min(100, Math.round((o.inscritos / o.vagas_max) * 100));
        const ok = o.inscritos >= min;
        return `
        <div class="horario1">
            <div class="horarios-detalhe">
                <div class="cod-turma">
                    <h3>${esc(o.codigo)}</h3>
                    <p>${ok ? 'Quórum atingido' : 'Abaixo do mínimo'}</p>
                </div>
                <p>${esc(o.disciplina)}</p>
                <h3>Prof. ${esc(o.professor || 'A definir')}</h3>
                <div class="linha-tempo">
                    <h3>${o.creditos} créditos</h3>
                    <h3>${o.inscritos} / ${o.vagas_max} inscritos</h3>
                </div>
                <div class="barra">
                    <div class="barra-preenchida ${ok ? '' : 'barra-alerta'}" style="width: ${pct}%"></div>
                </div>
                <div class="rodape-horario">
                    <h3 class="${ok ? '' : 'texto-alerta'}">
                        ${ok ? `${o.vagas_restantes} vagas disponíveis` : `Mínimo de ${min} alunos`}
                    </h3>
                    <p class="status-inline ${ok ? 'ok' : 'bad'}">
                        ${ok ? 'Apta para ativação' : 'Será cancelada'}
                    </p>
                </div>
            </div>
        </div>`;
    }).join('');

    const encerrado = estadoSec.semestre.status === 'encerrado';
    document.getElementById('tbody-encerramento').innerHTML = estadoSec.ofertas.map(o => {
        const ok = o.inscritos >= (o.min_alunos || 3);
        const label = encerrado
            ? (o.status === 'ativa' ? 'Ativada' : 'Cancelada')
            : (ok ? 'Será ativada' : 'Será cancelada (< 3 alunos)');
        return `
        <tr>
            <td><strong>${esc(o.codigo)}</strong></td>
            <td>${esc(o.disciplina)}</td>
            <td>Prof. ${esc(o.professor || 'A definir')}</td>
            <td>${o.creditos} créditos</td>
            <td>${o.inscritos} / ${o.vagas_max}</td>
            <td><span class="status ${ok ? 'aprovada' : 'aberto'}">${label}</span></td>
        </tr>`;
    }).join('');
}

async function cadastrarDisciplina(e) {
    e.preventDefault();
    const btn = document.getElementById('btn-salvar-disciplina');
    btn.disabled = true;

    const codigo = document.getElementById('disc-codigo').value.trim().toUpperCase();
    const nome = document.getElementById('disc-nome').value.trim();
    const professorId = document.getElementById('disc-professor').value;
    const creditos = Number(document.getElementById('disc-creditos').value);
    const vagasMax = Number(document.getElementById('disc-vagas').value);
    const cursoId = estadoSec.cursos[0]?.id || 1;

    const { data: disc, error: errDisc } = await sb.from('disciplinas')
        .upsert({ curso_id: cursoId, codigo, nome, creditos }, { onConflict: 'codigo' })
        .select('id')
        .single();

    if (errDisc) {
        alert('Erro ao salvar disciplina: ' + errDisc.message);
        btn.disabled = false;
        return;
    }

    const { error: errOferta } = await sb.from('ofertas').insert({
        semestre_id: estadoSec.semestre.id,
        disciplina_id: disc.id,
        professor_id: professorId || null,
        vagas_max: vagasMax,
        min_alunos: 3,
        status: 'aberta'
    });

    btn.disabled = false;
    if (errOferta) {
        alert('Erro ao criar oferta no semestre: ' + errOferta.message);
        return;
    }

    e.target.reset();
    await carregarOfertas();
    alert(`Disciplina ${codigo} - ${nome} cadastrada e ofertada em ${estadoSec.semestre.ano}.${estadoSec.semestre.periodo}!`);
}

async function encerrarPeriodo() {
    if (!confirm(`Confirma o encerramento oficial de ${estadoSec.semestre.ano}.${estadoSec.semestre.periodo}?`)) return;

    // Chama diretamente a função RPC criada no seu SQL!
    const { data, error } = await sb.rpc('encerrar_periodo_matriculas', {
        p_semestre_id: estadoSec.semestre.id
    });

    if (error) {
        alert('Erro ao encerrar período: ' + error.message);
        return;
    }

    estadoSec.semestre.status = 'encerrado';
    atualizarEstadoSemestreUI();
    await carregarOfertas();
    alert(
        `Período encerrado com sucesso!\n` +
        `• Turmas ativadas: ${data.ofertas_ativas}\n` +
        `• Turmas canceladas: ${data.ofertas_canceladas}\n` +
        `• Cobranças geradas: ${data.cobrancas_geradas}`
    );
}

async function reabrirPeriodo() {
    const { error } = await sb.from('semestres')
        .update({ status: 'matriculas_abertas' })
        .eq('id', estadoSec.semestre.id);

    if (error) { alert(error.message); return; }

    await sb.from('ofertas')
        .update({ status: 'aberta' })
        .eq('semestre_id', estadoSec.semestre.id);

    estadoSec.semestre.status = 'matriculas_abertas';
    atualizarEstadoSemestreUI();
    await carregarOfertas();
}

function atualizarEstadoSemestreUI() {
    const encerrado = estadoSec.semestre.status === 'encerrado';
    const selo = document.getElementById('selo-periodo');

    selo.textContent = encerrado ? 'Período encerrado' : 'Inscrições abertas';
    selo.classList.toggle('encerrado', encerrado);

    document.getElementById('status-fechamento').textContent = encerrado
        ? `PERÍODO ${estadoSec.semestre.ano}.${estadoSec.semestre.periodo} ENCERRADO OFICIALMENTE`
        : `FECHAMENTO OFICIAL · PERÍODO ${estadoSec.semestre.ano}.${estadoSec.semestre.periodo} EM ANDAMENTO`;

    document.querySelectorAll('#form-cadastrar-disciplina input, #form-cadastrar-disciplina select, #form-cadastrar-disciplina button')
        .forEach(el => { el.disabled = encerrado; });

    document.getElementById('btn-encerrar-periodo').style.display = encerrado ? 'none' : 'inline-block';
    document.getElementById('btn-reabrir').style.display = encerrado ? 'inline-block' : 'none';
}

function renderizarUsuarios() {
    const tbody = document.getElementById('tbody-usuarios');
    tbody.innerHTML = estadoSec.usuarios.map(u => `
        <tr>
            <td><strong>${esc(u.nome || 'Sem nome')}</strong></td>
            <td>${esc(u.email || '—')}</td>
            <td>${esc(u.id.slice(0, 8))}...</td>
            <td><span class="status ${u.role === 'professor' ? 'andamento' : 'aprovada'}">${esc(u.role)}</span></td>
            <td>
                <button type="button" class="btn-secundario" style="padding:6px 12px;font-size:12px"
                    onclick="editarUsuario('${u.id}', '${esc(u.nome || '')}', '${esc(u.role)}')">
                    Editar
                </button>
            </td>
        </tr>`).join('');
}

async function editarUsuario(id, nomeAtual, roleAtual) {
    const novoNome = prompt('Nome completo:', nomeAtual);
    if (novoNome === null) return;
    const novoRole = prompt('Perfil (aluno, professor ou secretaria):', roleAtual);
    if (novoRole === null) return;

    const { error } = await sb.from('profiles')
        .update({ nome: novoNome.trim(), role: novoRole.trim().toLowerCase() })
        .eq('id', id);

    if (error) { alert('Erro ao atualizar usuário: ' + error.message); return; }
    await carregarPerfis();
}

initSecretaria();