async function init() {
    const perfil = await exigirLogin();
    if (!perfil) return;
    if (perfil.role !== 'professor') {
        location.href = PAGINA_INICIAL[perfil.role] || 'login.html';
        return;
    }

    document.getElementById('subtitulo-docencia').textContent =
        `${perfil.nome} - Matrículas em acompanhamento.`;

    const lista = document.getElementById('lista-turmas');

    const { data: ofertas, error } = await sb.from('ofertas')
        .select('id, status, vagas_max, min_alunos, disciplinas(codigo, nome, creditos), semestres(ano, periodo, status, inicio_matricula, fim_matricula)')
        .eq('professor_id', perfil.id)
        .order('id');

    if (error) { lista.innerHTML = '<p>Erro: ' + esc(error.message) + '</p>'; return; }
    if (!ofertas.length) { lista.innerHTML = '<p>Você ainda não leciona nenhuma disciplina.</p>'; return; }

    const sem = ofertas[0].semestres;
    if (sem) {
        document.getElementById('titulo-docencia').textContent = `DOCÊNCIA / ${sem.ano}.${sem.periodo}`;
        document.getElementById('selo-docencia').textContent =
            sem.status === 'encerrado' ? 'Período encerrado' : 'Inscrições abertas';
        if (sem.inicio_matricula && sem.fim_matricula) {
            document.getElementById('prazo-docencia').textContent = `${sem.inicio_matricula} a ${sem.fim_matricula}`;
        }
    }

    const { data: mats, error: erroM } = await sb.from('matriculas')
        .select('oferta_id')
        .in('oferta_id', ofertas.map(o => o.id))
        .eq('status', 'ativa');

    if (erroM) { lista.innerHTML = '<p>Erro: ' + esc(erroM.message) + '</p>'; return; }

    let aptas = 0, risco = 0;

    lista.innerHTML = ofertas.map(o => {
        const qtd = mats.filter(m => m.oferta_id === o.id).length;
        const min = o.min_alunos || 3;
        const pct = Math.min(100, Math.round((qtd / o.vagas_max) * 100));
        const ok = qtd >= min;
        ok ? aptas++ : risco++;

        return `
        <div class="horario1">
            <div class="horarios-detalhe">
                <div class="cod-turma">
                    <h3>${esc(o.disciplinas.codigo)}</h3>
                    <p class="${ok ? '' : 'alerta'}">${ok ? 'Turma apta' : 'Abaixo do mínimo'}</p>
                </div>
                <p>${esc(o.disciplinas.nome)}</p>
                <h3>Semestre ${o.semestres.ano}.${o.semestres.periodo}</h3>
                <div class="linha-tempo">
                    <h3>${o.disciplinas.creditos} créditos</h3>
                    <h3>${qtd} / ${o.vagas_max} inscritos</h3>
                </div>
                <div class="barra"><div class="barra-preenchida" style="width: ${pct}%"></div></div>
                <div class="rodape-horario">
                    <h3>${ok ? (o.vagas_max - qtd) + ' vagas disponíveis' : 'Mínimo de ' + min + ' alunos'}</h3>
                    <a href="professor-alunos.html?turma=${encodeURIComponent(o.disciplinas.codigo)}">Ver alunos</a>
                </div>
            </div>
        </div>`;
    }).join('');

    document.getElementById('cnt-turmas').textContent = ofertas.length;
    document.getElementById('cnt-alunos').textContent = mats.length;
    document.getElementById('cnt-risco').textContent = `${aptas} / ${risco}`;
}

init();