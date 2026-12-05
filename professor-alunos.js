const estadoProfAlunos = {
    perfil: null,
    ofertas: [],
    ofertaAtual: null,
    matriculas: []
};

async function initProfessorAlunos() {
    const perfil = await exigirLogin();
    if (!perfil) return;
    if (perfil.role !== 'professor') {
        location.href = PAGINA_INICIAL[perfil.role] || 'login.html';
        return;
    }
    estadoProfAlunos.perfil = perfil;

    const { data: ofertas, error } = await sb.from('ofertas')
        .select('id, status, vagas_max, min_alunos, disciplinas(codigo, nome, creditos), semestres(ano, periodo, fim_matricula)')
        .eq('professor_id', perfil.id)
        .order('id');

    if (error || !ofertas?.length) {
        document.getElementById('cab-disciplina').textContent = 'Nenhuma turma encontrada';
        return;
    }

    estadoProfAlunos.ofertas = ofertas;

    const params = new URLSearchParams(location.search);
    const codUrl = (params.get('turma') || '').toUpperCase();
    estadoProfAlunos.ofertaAtual =
        ofertas.find(o => o.disciplinas.codigo.toUpperCase() === codUrl) || ofertas[0];

    renderizarAbas();
    await carregarAlunosDaTurma();

    document.getElementById('busca-aluno').addEventListener('input', renderizarTabelaAlunos);
    document.getElementById('filtro-tipo').addEventListener('change', renderizarTabelaAlunos);
}

function renderizarAbas() {
    const atualId = estadoProfAlunos.ofertaAtual.id;
    document.getElementById('abas-turmas').innerHTML = estadoProfAlunos.ofertas.map(o => `
        <a href="professor-alunos.html?turma=${encodeURIComponent(o.disciplinas.codigo)}"
           class="aba ${o.id === atualId ? 'ativa' : ''}">
            ${esc(o.disciplinas.codigo)} · ${esc(o.disciplinas.nome)}
        </a>
    `).join('');
}

async function carregarAlunosDaTurma() {
    const o = estadoProfAlunos.ofertaAtual;
    document.getElementById('cab-codigo').textContent =
        `DOCÊNCIA / ${o.semestres.ano}.${o.semestres.periodo} / ${o.disciplinas.codigo}`;
    document.getElementById('cab-disciplina').textContent = o.disciplinas.nome;
    document.getElementById('cab-detalhe').textContent =
        `${o.disciplinas.codigo} · ${o.disciplinas.creditos} créditos · ${estadoProfAlunos.perfil.nome}`;

    if (o.semestres.fim_matricula) {
        document.getElementById('stat-prazo').textContent = o.semestres.fim_matricula;
    }

    const { data: mats, error } = await sb.from('matriculas')
        .select('tipo, aluno:profiles(id, nome, email)')
        .eq('oferta_id', o.id)
        .eq('status', 'ativa');

    if (error) {
        alert('Erro ao carregar alunos: ' + error.message);
        return;
    }

    estadoProfAlunos.matriculas = (mats || [])
        .sort((a, b) => (a.aluno?.nome || '').localeCompare(b.aluno?.nome || ''));

    const total = estadoProfAlunos.matriculas.length;
    const min = o.min_alunos || 3;
    const apta = total >= min;

    document.getElementById('stat-inscritos').textContent = `${total} / ${o.vagas_max}`;
    document.getElementById('stat-vagas').textContent = Math.max(0, o.vagas_max - total);
    document.getElementById('stat-situacao').textContent = apta ? 'Ativada' : 'Cancelada (< 3)';
    document.getElementById('selo-turma').textContent = apta ? 'Turma apta' : 'Abaixo do mínimo';

    renderizarTabelaAlunos();
}

function renderizarTabelaAlunos() {
    const busca = document.getElementById('busca-aluno').value.toLowerCase();
    const tipoFiltro = document.getElementById('filtro-tipo').value;

    const filtrados = estadoProfAlunos.matriculas.filter(m => {
        const matchTipo = !tipoFiltro || m.tipo === tipoFiltro;
        const matchBusca = !busca || [m.aluno?.nome, m.aluno?.ra, m.aluno?.email]
            .some(v => (v || '').toLowerCase().includes(busca));
        return matchTipo && matchBusca;
    });

    const tbody = document.getElementById('tbody-alunos');
    tbody.innerHTML = filtrados.length
        ? filtrados.map(m => `
            <tr>
                <td>${esc(m.aluno?.id ? m.aluno.id.slice(0, 8).toUpperCase() : '—')}</td>
                <td><strong>${esc(m.aluno?.nome || '—')}</strong></td>
                <td>${esc(m.aluno?.email || '—')}</td>
                <td>
                    <span class="status ${m.tipo === 'obrigatoria' ? 'aprovada' : 'andamento'}">
                        ${m.tipo === 'obrigatoria' ? '1ª opção - Obrigatória' : 'Optativa'}
                    </span>
                </td>
            </tr>`).join('')
        : '<tr><td colspan="4">Nenhum aluno encontrado para os filtros atuais.</td></tr>';

    document.getElementById('contagem-tabela').textContent =
        `Mostrando ${filtrados.length} de ${estadoProfAlunos.matriculas.length} alunos inscritos`;
}

initProfessorAlunos();