const form = document.querySelector('#form-post');
const titulo = document.querySelector('#titulo');
const conteudo = document.querySelector('#conteudo');
const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');
const cardPost = document.querySelector('#card-post');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const data = {
    title: titulo.value,
    body: conteudo.value,
    userId: 1
  };

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: {
      'Content-type': 'application/json; charset=UTF-8'
    }
  })
    .then(function(response) {
      return response.json();
    })
    .then(function(json) {
      tituloRenderizar.innerHTML = data.title;
      conteudoRenderizar.innerHTML = data.body;
      cardPost.classList.remove('escondido');
    });
});