# Areco AI Report Builder

O projeto que desenvolvi foi o Areco AI Report Builder, uma proposta que utiliza inteligência artificial para facilitar a criação de relatórios dentro do Areco Manager.

Vou apresentar um pouco da ideia, o funcionamento do protótipo e algumas decisões que tomei durante o desenvolvimento.

## Problema

Para esse desafio, escolhi trabalhar com a criação de relatórios avançados.

A ideia surgiu ao pensar na dificuldade que um usuário pode ter ao precisar criar consultas, selecionar campos, configurar filtros e organizar informações para gerar um relatório.

Minha proposta foi simplificar esse processo utilizando inteligência artificial.

Em vez de configurar tudo manualmente, o usuário pode simplesmente descrever o relatório que deseja criar, utilizando linguagem natural.

A partir disso, a IA interpreta a solicitação e prepara uma sugestão de configuração.

Minha hipótese é que isso pode reduzir o tempo de criação dos relatórios e tornar a funcionalidade mais acessível para diferentes perfis de usuários.

## Decisões

- **Interface corporativa e focada na leitura:** superfícies claras, azul institucional, tipografia compacta e controles com estados visíveis seguem o design system do Areco Manager.
- **Código organizado por funcionalidade:** páginas, componentes, hooks, tipos e dados de relatórios ficam separados por feature em `src/features`. Elementos compartilhados ficam em `src/components`.
- **Componentes reutilizáveis:** botões, campos, dropdowns, breadcrumb e ícones SVG em React mantêm os padrões visuais consistentes.
- **Busca e revisão:** a lista pesquisa por código, nome, descrição e autor. A prévia permite ordenar as colunas de cliente, quantidade, valor e data.
- **Protótipo sem serviços externos:** os dados são locais e a geração é simulada. A aprovação muda o estado da interface, mas não grava o relatório no ERP nem gera um registro de auditoria real. As regras de bloqueio atuais são demonstrações no cliente, não controles de autorização.
- **Importações:** o alias `@` aponta para `src`, reduzindo caminhos relativos entre features e componentes.

## Tecnologias

- React e TypeScript
- Vite
- Tailwind CSS

## Como executar

Pré-requisitos: Node.js compatível com a versão do Vite definida no projeto e npm.

```bash
npm ci
npm run dev
```

O Vite informa no terminal o endereço local da aplicação. A página inicial exibe **Relatórios Avançados**; o assistente está disponível em `/assistente-ia`.

Outros comandos:

```bash
npm run build    # verifica os tipos e gera a versão de produção em dist/
npm run preview  # serve localmente a versão gerada
npm run lint     # executa o Oxlint
```

## Estrutura principal

```text
src/
  components/                  # elementos reutilizáveis e ícones
  features/
    reports/                   # lista e busca de relatórios
    ai-report-assistant/       # solicitação, configuração, prévia e aprovação
  App.tsx                      # seleciona a página pela rota
  index.css                    # estilos e tokens visuais
```

## O que faria com mais tempo

1. Integraria o assistente e os relatórios ao backend do ERP, mantendo credenciais e validações fora do navegador.
2. Substituiria a simulação de IA por uma API que produzisse uma configuração estruturada e validável, com verificações de permissões aplicadas no servidor.
3. Implementaria persistência real da aprovação, inclusão na lista de relatórios.
4. Adicionaria testes automatizados para busca, ordenação, estados de erro, permissões e aprovação; também testes de fluxo no navegador.

## Vídeo

Link: https://drive.google.com/file/d/1TeRvpuMWU_vCF787WueG4rnKnTdCBO7k/view?usp=sharing
