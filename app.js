// ===== Supabase (cole os valores de Project Settings > API) =====
const SUPABASE_URL = 'https://smgexlbokszbembvjazv.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_njGvSCLoAa5cc8jMLqZMJg_VuO9_8Os';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== Tema claro/escuro (todas as páginas) =====
(function () {
    const salvo = localStorage.getItem('tema');
    if (salvo) document.documentElement.setAttribute('data-theme', salvo);
    document.addEventListener('DOMContentLoaded', () => {
        const btn = document.getElementById('btn-tema');
        if (!btn) return;
        btn.addEventListener('click', () => {
            const novo = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', novo);
            localStorage.setItem('tema', novo);
        });
    });
})();

// ===== Sessão =====
const PAGINA_INICIAL = { aluno: 'geral.html', professor: 'professor.html', secretaria: 'secretaria.html' };

// Chame no início de cada página protegida. Retorna o perfil ou null (e redireciona).
async function exigirLogin() {
    const { data: { session } } = await sb.auth.getSession();
    if (!session) { location.href = 'login.html'; return null; }
    const { data: perfil } = await sb.from('profiles').select('*').eq('id', session.user.id).single();
    if (!perfil) { await sb.auth.signOut(); location.href = 'login.html'; return null; }
    const nome = document.getElementById('usuario-nome');
    const ra = document.getElementById('usuario-ra');
    if (nome) nome.textContent = perfil.nome;
    if (ra) ra.textContent = perfil.ra ? 'RA: ' + perfil.ra : perfil.role;
    // clicar no nome faz logout
    const alvo = document.querySelector('.texto-usuario');
    if (alvo) {
        alvo.style.cursor = 'pointer';
        alvo.title = 'Clique para sair';
        alvo.onclick = async () => { await sb.auth.signOut(); location.href = 'login.html'; };
    }
    return perfil;
}

function esc(s) {
    const d = document.createElement('div');
    d.textContent = s ?? '';
    return d.innerHTML;
}