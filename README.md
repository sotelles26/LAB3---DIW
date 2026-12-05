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
- 🏛️ **Painel da Secretaria Acadêmica:** Cadastro de novas disciplinas e ofertas, gerenciamento de usuários e execução da função RPC `encerrar_periodo_matriculas
