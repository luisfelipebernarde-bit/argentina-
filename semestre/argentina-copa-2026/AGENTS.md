# AGENTS — Orientações para agentes deste repositório

Objetivo: Fornecer instruções concisas e acionáveis para que agentes de IA sejam produtivos rapidamente.

Fatos rápidos
- Tipo de projeto: site estático de página única (sem ferramentas de build).
- Entrada: [index.html](index.html)
- Não há `package.json` nem scripts de build/test — abra `index.html` em um navegador para executar.

Arquivos principais
- [index.html](index.html) — ponto de entrada do site, conteúdo e estrutura.
- [script.js](script.js) — comportamentos de UI (carrossel, menu, modal, formulário).
- [style.css](style.css) — estilos visuais e regras responsivas.
- `fotos/` — ativos de imagem usados no site.
- [comentarios](comentarios) — notas do desenvolvedor e plano de implementação.

Convenções e padrões importantes
- Os links de navegação usam a classe `nav-link` e o atributo `data-target`; mantenha-os ao adicionar seções para que o scroll suave funcione.
- O site utiliza uma classe `Carousel` leve; atualize `script.js` ao alterar a marcação ou o comportamento do carrossel.
- As imagens são referenciadas como `fotos/<nome>.jfif`; evite renomear imagens sem atualizar todas as referências.

Orientações para tarefas comuns do agente
- Edição de conteúdo: altere `index.html` e adicione imagens em `fotos/` conforme necessário. Preserve os IDs de seção e o uso de `nav-link`.
- Correções de comportamento: atualize `script.js`. Teste em um navegador (abra `index.html`).
- Ajustes de estilo: edite `style.css`. Mantenha responsividade e acessibilidade em mente.
- Adicione testes ou CI apenas se o repositório for expandido com um sistema de build; caso contrário, prefira verificações manuais pequenas.

Segurança e escopo
- Não mova nem exclua ativos em `fotos/` sem aprovação explícita — muitas imagens são referenciadas pelo nome.
- Mantenha as mudanças mínimas e focadas; este repositório é um site estático de demonstração/aprendizado.

Personalizações recomendadas
- Adicionar um arquivo de instruções para agentes no repositório (por exemplo, `.github/copilot-instructions.md`) que documente passos de deploy, estilo de mensagens de commit desejado e arquivos sensíveis a evitar.

Se desejar, posso criar o arquivo recomendado `.github/copilot-instructions.md` em seguida.
