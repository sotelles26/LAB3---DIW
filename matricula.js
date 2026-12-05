const estado = { perfil: null, semestre: null, ofertas: [], minhas: new Map(), busca: '' };
const lista = document.getElementById('lista-disciplinas');

async function init() {
    const perfil = await exigirLogin();
    if (!perfil) return;
    estado.perfil = perfil;

    const { data: sem } = await sb.from('semestres').select('*')
        .eq('status', 'matriculas_abertas').order('inicio_matricula', { ascending: false })
        .limit(1).maybeSingle();
    if (!sem) { lista.innerHTML = '<p>Não há período de matrículas aberto.</p>'; return; }
    estado.semestre = sem;

    document.getElementById('titulo-semestre').textContent = 'GRADUAÇÃO / ' + sem.ano + '.' + sem.periodo;
    document.getElementById('prazo').textContent = formatarPrazo(sem.inicio_matricula, sem.fim_matricula);

    await carregar();

    document.getElementById('busca').addEventListener('input', e => {
        estado.busca = e.target.value.toLowerCase();
        renderizar();
    });
    document.getElementById('filtro-busca').addEventListener('submit', e => e.preventDefault());
    lista.addEventListener('click', aoClicarCard);
    document.getElementById('btn-confirmar').addEventListener('click', confirmar);
    document.getElementById('btn-cancelar').addEventListener('click', cancelarSemestre);
}

async function carregar() {
    const [o, m] = await Promise.all([
        sb.from('vw_ofertas_detalhe').select('*').eq('semestre_id', estado.semestre.id).order('codigo'),
        sb.from('matriculas').select('id,oferta_id,tipo').eq('aluno_id', estado.perfil.id).eq('status', 'ativa')
    ]);
    estado.ofertas = o.data || [];
    estado.minhas = new Map((m.data || []).map(x => [x.oferta_id, x]));
    renderizar();
}

function renderizar() {
    const f = estado.busca;
    const visiveis = estado.ofertas.filter(c =>
        !f || [c.disciplina, c.codigo, c.professor].some(t => (t || '').toLowerCase().includes(f)));

    lista.innerHTML = visiveis.map(c => {
        const mat = estado.minhas.get(c.oferta_id);
        const pct = Math.round(c.inscritos / c.vagas_max * 100);
        const aviso = c.inscritos < c.min_alunos
            ? 'Abaixo do mínimo de ' + c.min_alunos + ' alunos'
            : c.vagas_restantes + ' vagas disponíveis';
        let selo = 'Não selecionada', acao;
        if (mat) {
            selo = mat.tipo === 'obrigatoria' ? '1ª opção - Obrigatória' : 'Optativa';
            acao = `<p class="acao" data-remover="${mat.id}">Remover</p>`;
        } else if (c.vagas_restantes <= 0) {
            acao = '<p>Lotada</p>';
        } else {
            acao = `<p class="acao" data-oferta="${c.oferta_id}" data-tipo="obrigatoria">+ Obrigatória</p>
                    <p class="acao" data-oferta="${c.oferta_id}" data-tipo="optativa">+ Optativa</p>`;
        }
        return `
        <div class="horarios-detalhe">
            <div class="cod-turma"><h3>${esc(c.codigo)}</h3><p>${selo}</p></div>
            <p>${esc(c.disciplina)}</p>
            <h3>Prof. ${esc(c.professor || 'a definir')}</h3>
            <div class="linha-tempo">
                <h3>${c.creditos} créditos</h3>
                <h3>${c.inscritos} / ${c.vagas_max} inscritos</h3>
            </div>
            <div class="barra"><div class="barra-preenchida" style="width:${pct}%"></div></div>
            <div class="rodape-horario"><h3>${aviso}</h3><div style="display:flex;gap:14px">${acao}</div></div>
        </div>`;
    }).join('');
    atualizarResumo();
}

function contar(tipo) {
    return [...estado.minhas.values()].filter(m => m.tipo === tipo).length;
}

function atualizarResumo() {
    const ob = contar('obrigatoria'), op = contar('optativa');
    const creditos = estado.ofertas.filter(c => estado.minhas.has(c.oferta_id))
        .reduce((s, c) => s + c.creditos, 0);
    document.getElementById('cnt-obrig').textContent = ob + ' / 4';
    document.getElementById('cnt-optat').textContent = op + ' / 2';
    const cr = document.getElementById('cnt-creditos');
    if (cr) cr.textContent = creditos;
    document.getElementById('resumo-selecao').textContent = ob + ' obrigatórias + ' + op + ' optativas';
}

async function aoClicarCard(e) {
    const el = e.target.closest('.acao');
    if (!el) return;
    let r;
    if (el.dataset.remover) {
        r = await sb.from('matriculas').update({ status: 'cancelada' }).eq('id', el.dataset.remover);
    } else {
        r = await sb.from('matriculas').insert({
            aluno_id: estado.perfil.id,
            oferta_id: Number(el.dataset.oferta),
            tipo: el.dataset.tipo
        });
    }
    if (r.error) { alert(r.error.message); return; }
    await carregar();
}

function confirmar() {
    const ob = contar('obrigatoria'), op = contar('optativa');
    if (ob !== 4 || op !== 2) {
        alert('Selecione exatamente 4 obrigatórias e 2 optativas (você tem ' + ob + ' e ' + op + ').');
        return;
    }
    document.getElementById('status-selecao').textContent = 'SUA MATRÍCULA ESTÁ REGISTRADA';
    alert('Matrícula registrada! A cobrança será gerada pela secretaria ao encerrar o período.');
}

async function cancelarSemestre() {
    const ids = [...estado.minhas.values()].map(m => m.id);
    if (!ids.length) return;
    if (!confirm('Cancelar todas as matrículas deste semestre?')) return;
    const { error } = await sb.from('matriculas').update({ status: 'cancelada' }).in('id', ids);
    if (error) { alert(error.message); return; }
    await carregar();
}

function formatarPrazo(ini, fim) {
    const f = (s, ano) => new Date(s)
        .toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', ...(ano && { year: 'numeric' }) })
        .replace(/\./g, '');
    return f(ini) + ' a ' + f(fim, true);
}

init();