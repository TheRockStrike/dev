# Roque Perez — desenvolvimento de software

Portfólio estático independente, sem bibliotecas ou serviços obrigatórios. Abra `index.html` diretamente ou sirva esta pasta com um servidor estático, por exemplo `python -m http.server 8000`. O projeto de segurança anterior não é alterado. A versão de produção é o próprio conteúdo desta pasta: não há etapa de compilação nem dependências para instalar.

## Conteúdo editável

Em `config.js`, atualize a idade manualmente, as competências, o endereço do outro portfólio e os projetos. Enquanto `cybersecurityUrl` estiver vazio, o botão correspondente fica desabilitado. Use um endereço HTTPS público. O WhatsApp e a mensagem inicial também estão nesse arquivo. Os demais textos estão em `index.html`.

Para acrescentar um projeto autorizado, adicione um objeto ao array `projects` em `config.js`:

```js
{
  type: 'PROJETO REAL', // ou EXPERIMENTO PESSOAL
  name: 'Nome',
  description: 'Descrição do projeto.',
  problem: 'Problema que pretende resolver.',
  technologies: 'Tecnologias utilizadas',
  learning: 'Aprendizados técnicos',
  image: './assets/projeto.webp', // opcional; prefira arquivos otimizados
  imageAlt: 'Descrição acessível da imagem',
  url: 'https://exemplo.com', // demonstração opcional e autorizada
  repository: 'https://github.com/exemplo/repositorio' // opcional e autorizado
}
```

As demonstrações do laboratório são conceitos criados para o portfólio, não clientes ou projetos contratados. Não há execução de código arbitrário: o LED e os sensores são simulações no navegador. A idade é uma informação fornecida e requer atualização manual.

## Publicação no GitHub Pages

1. Revise os conteúdos, imagens e informações que serão públicos, incluindo o número de WhatsApp.
2. Quando autorizar a publicação, crie um repositório independente e envie os arquivos para a branch `main`.
3. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**. O workflow incluído publica após o push em `main` ou execução manual.
4. Depois que houver uma URL pública, substitua o endereço relativo de `og:image` em `index.html` por uma URL HTTPS absoluta para a imagem de compartilhamento. Para compatibilidade com plataformas que não aceitam SVG em Open Graph, converta `assets/og.svg` em PNG de 1200 × 630 e use a URL absoluta do PNG. Adicione também `og:url` e o endereço canônico quando o domínio estiver definido.

Não há rastreamento, fontes externas ou chamadas de rede em segundo plano. O WhatsApp abre um serviço externo quando acionado. Há suporte a teclado, preferência por movimento reduzido e layouts móveis. JavaScript é necessário para as simulações, menus e conteúdo configurável.
