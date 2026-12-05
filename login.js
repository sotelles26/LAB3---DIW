let papelEscolhido = 'aluno';

document.querySelectorAll('.btn-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.btn-toggle').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        papelEscolhido = btn.textContent.trim().toLowerCase(); // aluno | professor | secretaria
    });
});

document.getElementById('form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const botao = e.target.querySelector('button[type=submit]');
    botao.disabled = true;

    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
        alert('E-mail ou senha inválidos.');
        botao.disabled = false;
        return;
    }
    const { data: perfil } = await sb.from('profiles').select('role').eq('id', data.user.id).single();
    if (!perfil || perfil.role !== papelEscolhido) {
        await sb.auth.signOut();
        alert('Esse usuário não tem o perfil "' + papelEscolhido + '".');
        botao.disabled = false;
        return;
    }
    location.href = PAGINA_INICIAL[perfil.role];
});