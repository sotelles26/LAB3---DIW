# 🏷️ Sistema de Matrículas Universitárias (LAB03) 👨‍💻

> [!NOTE]
> Sistema web para informatização do processo de matrículas universitárias, permitindo que alunos realizem e cancelem inscrições em disciplinas, professores acompanhem suas turmas e a secretaria acadêmica gerencie o currículo semestral, quórum de turmas e notificações ao sistema de cobranças.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        Este projeto foi desenvolvido no âmbito da disciplina de <b>Desenvolvimento de Interfaces Web (DIW), sob orientação do <a href="https://github.com/joaopauloaramuni">Prof. Dr. João Paulo Aramuni</a>. A aplicação informatiza o fluxo de matrículas de uma universidade utilizando <b>HTML5, CSS3, Bootstrap 5 e JavaScript</b> integrados ao <b>Supabase (PostgreSQL + Supabase Auth)</b>. O sistema implementa regras de negócio completas no banco de dados e na interface: limite de 4 disciplinas obrigatórias (1ª opção) e 2 optativas por semestre, janela oficial de matrícula e cancelamento, quórum mínimo de 3 alunos e limite máximo de 60 vagas por turma, encerramento oficial do semestre pela secretaria e geração automática de cobranças.
      </div>
    </td>
  </tr> 
</table>

---

## 🚧 Status do Projeto

[![Versão](https://img.shields.io/badge/Versão-v1.0.0-blue?style=for-the-badge)](https://github.com/seu-usuario/seu-repositorio/releases)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
[![Licença](https://img.shields.io/badge/Licença-MIT-007ec6?style=for-the-badge&logo=opensourceinitiative)](#licença)

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Histórias de Usuário](#-histórias-de-usuário)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
  - [Diagramas UML e Modelo de Dados](#diagramas-uml-e-modelo-de-dados)
- [Instalação e Execução](#-instalação-e-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Configuração do Supabase (Banco de Dados e Auth)](#configuração-do-supabase-banco-de-dados-e-auth)
  - [Como Executar a Aplicação](#como-executar-a-aplicação)
  - [Credenciais de Teste](#credenciais-de-teste)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Testes](#-testes)
- [Documentações Utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 📝 Sobre o Projeto

O **Sistema de Matrículas Universitárias** foi projetado para substituir processos manuais de inscrição semestral por uma plataforma centralizada, segura e auditável, atendendo aos três perfis acadêmicos da instituição:

- **Por que ele existe:** Universidades precisam coordenar períodos curtos de matrícula, controlar limites de vagas por sala, validar quórum mínimo para abertura de turmas e integrar imediatamente as inscrições ao setor financeiro.
- **Qual problema ele resolve:** Evita conflitos de capacidade (acima de 60 alunos), impede excesso de disciplinas por estudante (máximo de 4 obrigatórias e 2 optativas), automatiza o cancelamento de turmas com menos de 3 inscritos e elimina falhas de comunicação entre a secretaria e o sistema de cobranças.
- **Contexto:** Projeto acadêmico desenvolvido para o **Laboratório 03** da disciplina **Desenvolvimento de Interfaces Web (DIW)**(PUC Minas, 2º Período).
- **Onde pode ser utilizado:** Instituições de ensino superior e cursos de graduação que operam com matrícula semestral por créditos e disciplinas obrigatórias/optativas.

---

## 📋 Histórias de Usuário

### Perfil: Aluno
* **US01 — Autenticação no Sistema:** *Como aluno, quero realizar login com meu e-mail e senha para acessar meu portal acadêmico com segurança.*
* **US02 — Seleção de Disciplinas:** *Como aluno, quero visualizar as disciplinas ofertadas no semestre vigente e me matricular em até 4 disciplinas obrigatórias (1ª opção) e até 2 disciplinas optativas, respeitando o limite de 60 vagas por turma.*
* **US03 — Cancelamento de Matrícula:** *Como aluno, quero cancelar matrículas realizadas anteriormente enquanto o período oficial de inscrições estiver aberto.*
* **US04 — Acompanhamento Académico e Financeiro:** *Como aluno, quero consultar minhas disciplinas matriculadas, meu histórico acadêmico e as cobranças geradas após a confirmação do semestre.*

### Perfil: Professor
* **US05 — Consulta de Turmas:** *Como professor, quero visualizar todas as disciplinas sob minha responsabilidade no semestre, com o total de inscritos e o indicador de quórum mínimo (3 alunos).*
* **US06 — Lista de Alunos Inscritos:** *Como professor, quero acessar a lista detalhada de alunos matriculados em cada uma das minhas turmas, filtrando por nome, RA/ID, e-mail ou tipo de matrícula (obrigatória/optativa).*

### Perfil: Secretaria Acadêmica
* **US07 — Gestão de Currículo e Ofertas:** *Como funcionário da secretaria, quero cadastrar disciplinas, vincular professores responsáveis, definir vagas e ofertar as turmas no semestre ativo.*
* **US08 — Gestão de Perfis de Usuários:** *Como funcionário da secretaria, quero visualizar e atualizar os perfis de acesso (`aluno`, `professor`, `secretaria`) dos usuários cadastrados.*
* **US09 — Encerramento de Período e Notificação Financeira:** *Como funcionário da secretaria, quero encerrar oficialmente o período de matrículas para que turmas com 3 a 60 inscritos sejam ativadas, turmas com menos de 3 alunos sejam canceladas e o sistema de cobranças seja notificado automaticamente.*

---

## ✨ Funcionalidades Principais

- 🔐 **Autenticação e Controle de Acesso (RBAC):** Login via Supabase Auth com redirecionamento automático por perfil (`aluno`, `professor`, `secretaria`) e proteção de rotas no front-end e via *Row Level Security* (RLS) no PostgreSQL.
- 🎓 **Matrícula Semestral Inteligente:** Validação em tempo real e via *triggers* SQL do limite de **4 obrigatórias + 2 optativas**, bloqueio automático ao atingir **60 vagas** e verificação da janela de datas do semestre.
- 👨‍🏫 **Painel Docente:** Acompanhamento em tempo real do preenchimento das turmas, barras de progresso de vagas e listagem filtrável de alunos inscritos por disciplina.
- 🏛️ **Painel da Secretaria Acadêmica:** Cadastro de novas disciplinas e ofertas, gerenciamento de usuários e execução da função RPC `encerrar_periodo_matriculas.
- 💰 **Integração com Cobranças:** Geração automática de registros na tabela `cobrancas` calculados a partir dos créditos das disciplinas ativas de cada aluno no encerramento do período.
- 🌓 **Alternância de Tema:** Suporte a modo claro e escuro persistido no navegador.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end
* **Estrutura e Marcação:** HTML5
* **Estilização e Responsividade:** CSS3 customizado + Bootstrap 5.3.3
* **Lógica e Integração:** JavaScript (ES6+ Vanilla)
* **SDK de Comunicação:** `@supabase/supabase-js` v2.45.4

### 🖥️ Back-end & Banco de Dados (BaaS)
* **Plataforma:** Supabase
* **Banco de Dados Relacional:** PostgreSQL (com *Triggers*, *Views*, *Enums* e funções *RPC* em PL/pgSQL)
* **Autenticação e Segurança:** Supabase Auth + Políticas *Row Level Security* (RLS)

---

## 🏗 Arquitetura

O sistema adota uma arquitetura **Client-Server Serverless (BaaS)** dividida em duas camadas principais:

1. **Camada de Apresentação e Lógica de Interface (Front-end):** Páginas HTML5 estilizadas com Bootstrap 5 e CSS modular, controladas por scripts JavaScript dedicados a cada contexto (`login.js`, `matricula.js`, `professor.js`, `professor-alunos.js`, `secretaria.js`, `historico.js`) e um módulo compartilhado (`app.js`) responsável pela instância do cliente Supabase, guarda de sessão (`exigirLogin`) e utilitários de interface.
2. **Camada de Dados, Regras de Negócio e Segurança (Supabase / PostgreSQL):**
   - **Tabelas principais:** `cursos`, `profiles`, `disciplinas`, `semestres`, `ofertas`, `matriculas` e `cobrancas`.
   - **View consolidada:** `vw_ofertas_detalhe`, que agrega vagas ocupadas, vagas restantes e dados do professor/disciplina.
   - **Integridade no Banco:** A *trigger* `fn_validar_matricula` garante atomicidade contra condições de corrida (`FOR UPDATE`) no limite de 60 vagas e valida cotas de obrigatórias/optativas; a função RPC `encerrar_periodo_matriculas` executa transacionalmente a ativação/cancelamento de turmas e o faturamento na tabela `cobrancas`.

### Diagramas UML e Modelo de Dados

| Diagrama de Casos de Uso | Diagrama de Classes |
| :---: | :---: |
| <img src="./docs/diagrama-casos-de-uso.png" alt="Diagrama de Casos de Uso" width="320px"> | <img src="./docs/diagrama-classes.png" alt="Diagrama de Classes" width="320px"> |
| **Modelo Entidade-Relacionamento (DER)** | **Fluxo de Encerramento e Cobrança** |
| <img src="./docs/modelo-der.png" alt="Modelo Relacional PostgreSQL" width="320px"> | <img src="./docs/fluxo-encerramento.png" alt="Fluxo de Encerramento" width="320px"> |

> [!TIP]
> Adicione as imagens exportadas dos seus diagramas UML na pasta `/docs` com os nomes acima para que sejam exibidas automaticamente nesta tabela.

---

## 🔧 Instalação e Execução

### Pré-requisitos
* **Navegador Web moderno** (Chrome, Edge, Firefox)
* **Servidor HTTP local** (ex.: extensão **Live Server** no VS Code, Python `http.server` ou `npx serve`) — *necessário para evitar bloqueio de `localStorage` do Supabase Auth em protocolo `file://`*
* **Conta no [Supabase](https://supabase.com/)** com um projeto criado

---

### Configuração do Supabase (Banco de Dados e Auth)

1. Acesse o painel do seu projeto no **Supabase** e abra o **SQL Editor**.
2. Execute o script de criação do schema (`docs/schema.sql`), que cria os *ENUMs*, tabelas (`cursos`, `profiles`, `disciplinas`, `semestres`, `ofertas`, `matriculas`, `cobrancas`), *triggers*, *policies* RLS, a *view* `vw_ofertas_detalhe` e a função RPC `encerrar_periodo_matriculas`.
3. Em **Authentication → Providers → Email**, desative a opção *Confirm email* caso deseje testar cadastros imediatamente.
4. No arquivo `app.js`, confirme a URL e a `anon key` do seu projeto Supabase:
   ```javascript
   const SUPABASE_URL = '(https://smgexlbokszbembvjazv.supabase.co)';
   const SUPABASE_ANON_KEY = 'sb_publishable_njGvSCLoAa5cc8jMLqZMJg_VuO9_8Os';
   ```

---

### Como Executar a Aplicação

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/sistema-matriculas-lab03.git](https://github.com/seu-usuario/sistema-matriculas-lab03.git)
   cd sistema-matriculas-lab03
   ```

2. **Inicie um servidor HTTP local na raiz do projeto:**
   - **Via VS Code:** Clique com o botão direito em `login.html` e selecione **Open with Live Server**.
   - **Via Node.js:**
     ```bash
     npx serve .
     ```

3. **Acesse no navegador:**
   Abra `http://127.0.0.1:5500/login.html` (ou a porta exibida no terminal).

---

### Credenciais de Teste

Para validar todos os perfis do sistema em ambiente de demonstração, utilize as contas abaixo:

| Perfil | E-mail | Senha | Página Inicial |
| :--- | :--- | :--- | :--- |
| **Secretaria Acadêmica** | `secretaria@teste.com` | `lab31.0` | `secretaria.html` |
| **Professor** | `prof@teste.com` | `lab32.0` | `professor.html` |
| **Aluno 1** | `aluno1@teste.com` | `lab33.0` | `geral.html` / `matricula.html` |
| **Aluno 2** | `aluno2@teste.com` | `lab34.0` | `geral.html` / `matricula.html` |
| **Aluno 3** | `aluno3@teste.com` | `lab35.0` | `geral.html` / `matricula.html` |
| **Aluno 4** | `aluno4@teste.com` | `lab36.0` | `geral.html` / `matricula.html` |
| **Aluna (Marina)** | `marina@teste.com` | `lab37.0` | `geral.html` / `matricula.html` |

---

## 🚀 Deploy

Como o front-end é composto inteiramente por arquivos estáticos (HTML, CSS e JavaScript) e o back-end é gerenciado pelo Supabase em nuvem, o deploy pode ser realizado diretamente sem etapa de *build*:

1. **GitHub Pages:**
   - Acesse **Settings → Pages** no repositório do GitHub.
   - Selecione a branch `main` e a pasta `/ (root)` e clique em **Save**.
   - Renomeie ou redirecione `index.html` para `login.html` para acesso direto na URL raiz.
2. **Vercel / Netlify:**
   - Importe o repositório GitHub na plataforma escolhida deixando o comando de build vazio e o diretório de publicação como `.`.

---

## 📂 Estrutura de Pastas

```text
.
├── README.md                   # 📘 Documentação principal do projeto (Casos de Uso, Histórias e Guia)
├── app.js                      # 🔌 Configuração do cliente Supabase, controle de sessão e utilitários
├── login.html                  # 🔐 Tela de autenticação de usuários
├── login.js                    # 🔐 Lógica de login e redirecionamento por perfil
├── login.css                   # 🎨 Estilos globais, tema claro/escuro e componentes compartilhados
├── geral.html                  # 🏠 Visão geral do portal do aluno
├── matricula.html              # 📝 Tela de seleção e confirmação de matrícula do aluno
├── matricula.js                # 📝 Regras de seleção (4 obrigatórias + 2 optativas) e persistência
├── historico.html              # 📚 Consulta de histórico acadêmico do aluno
├── historico.js                # 📚 Carregamento das disciplinas cursadas/ativas do aluno
├── financeiro.html             # 💳 Consulta de cobranças semestrais geradas após encerramento
├── professor.html              # 👨‍🏫 Painel de turmas lecionadas pelo professor
├── professor.js                # 👨‍🏫 Listagem de ofertas do docente e status de quórum
├── professor-alunos.html       # 📋 Lista de alunos matriculados por turma
├── professor-alunos.js         # 📋 Filtros por aluno/tipo de matrícula e visualização da turma
├── secretaria.html             # 🏛️ Painel administrativo da Secretaria Acadêmica
├── secretaria.js               # 🏛️ Cadastro de disciplinas, gestão de perfis e encerramento via RPC
├── secretaria.css              # 🎨 Estilos específicos do painel da Secretaria Acadêmica
├── Son.png                     # 🖼️ Ícone de alternância de tema
└── /docs                       # 📂 Diagramas UML (Casos de Uso, Classes, DER) e scripts SQL
```

---

## 🎥 Demonstração

| Tela de Login | Matrícula do Aluno |
| :---: | :---: |
| <img src="./docs/print-login.png" alt="Tela de Login" width="380px"> | <img src="./docs/print-matricula.png" alt="Tela de Matrícula" width="380px"> |
| **Painel do Professor (Lista de Alunos)** | **Painel da Secretaria Acadêmica** |
| <img src="./docs/print-professor.png" alt="Painel do Professor" width="380px"> | <img src="./docs/print-secretaria.png" alt="Painel da Secretaria" width="380px"> |

---

## 🧪 Testes

Os fluxos funcionais foram validados por meio de testes manuais integrados cobrindo as regras de negócio especificadas:

1. **Validação de Cotas de Matrícula:** Tentativa de selecionar uma 5ª disciplina obrigatória ou 3ª optativa (bloqueada pela interface e pela *trigger* `fn_validar_matricula`).
2. **Controle de Vagas (Limite de 60 Alunos):** Verificação da contagem de vagas restantes na view `vw_ofertas_detalhe` e bloqueio de novas inserções ao atingir a capacidade máxima.
3. **Regra de Quórum Mínimo (3 Alunos) e Cobrança:** Inscrição de 3 alunos (`aluno1`, `aluno2`, `aluno3`) em uma disciplina e menos de 3 nas demais, seguida do acionamento de **Encerrar Período** na `secretaria.html` — confirmando a ativação da turma com quórum, o cancelamento das demais e a criação automática dos registros na tabela `cobrancas`.
4. **Isolamento de Permissões (RLS):** Tentativa de acesso direto a `secretaria.html` e `professor.html` com sessão de `aluno`, confirmando o bloqueio e redirecionamento imediato.

---

## 🔗 Documentações Utilizadas

* 📖 **Bootstrap 5:** [Documentação Oficial do Bootstrap 5.3](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
* 📖 **Supabase:** [Documentação Oficial do Supabase](https://supabase.com/docs)
* 📖 **Supabase JS:** [Referência da Biblioteca `supabase-js` v2](https://supabase.com/docs/reference/javascript/introduction)
* 📖 **Supabase Auth & RLS:** [Guia de Autenticação e Row Level Security](https://supabase.com/docs/guides/auth)
* 📖 **Guia de Estilo:** [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/)

---

## 🤝 Contribuição

1. Faça um `fork` do projeto.
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`).
3. Commit suas mudanças utilizando Conventional Commits (`git commit -m 'feat: Adiciona filtro na lista de alunos'`).
4. Faça o `push` para a branch (`git push origin feature/nova-funcionalidade`).
5. Abra um **Pull Request (PR)**.

---

## 🙏 Agradecimentos

* [**Engenharia de Software PUC Minas**](https://www.instagram.com/engsoftwarepucminas/) — Pelo suporte institucional e estrutura acadêmica da disciplina de Desenvolvimento de Interfaces Web.
* [**Prof. Dr. João Paulo Carneiro Aramuni**](https://github.com/joaopauloaramuni) — Pela orientação, especificação do Laboratório 03 e disponibilização do template oficial de documentação.

---

## 📄 Licença

Este projeto é distribuído sob a **Licença MIT**. Consulte o arquivo `LICENSE` para mais detalhes.
