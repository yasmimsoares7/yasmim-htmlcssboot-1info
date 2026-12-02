/* Mundo do Rock — menu, rodapé e efeito de rolagem compartilhados */
const NAV = [['index','Início'],['historia','História'],['bandas','Bandas'],['estilos','Estilos'],['curiosidades','Curiosidades'],['classica','Clássica']];
const page = document.body.dataset.page;

const links = NAV.map(([id, t]) =>
  `<li class="nav-item"><a class="nav-link${id === 'classica' ? ' gold' : ''}${id === page ? ' active' : ''}" href="${id}.html"${id === page ? ' aria-current="page"' : ''}>${t}</a></li>`
).join('');

document.getElementById('site-header').innerHTML = `
<nav class="navbar navbar-expand-lg navbar-dark fixed-top rock-nav"><div class="container">
  <a class="navbar-brand" href="index.html"><span class="bolt">ϟ</span> ROCK</a>
  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Abrir menu"><span class="navbar-toggler-icon"></span></button>
  <div class="collapse navbar-collapse" id="menu">
    <ul class="navbar-nav ms-auto align-items-lg-center">${links}</ul>
    <a class="btn btn-purple ms-lg-4 mt-3 mt-lg-0" href="bandas.html">Rock é vida!</a>
  </div>
</div></nav>`;

document.getElementById('site-footer').innerHTML = `
<footer><div class="container d-flex flex-wrap justify-content-between align-items-center gap-3">
  <a class="navbar-brand" href="index.html"><span class="bolt">ϟ</span> ROCK</a>
  <p class="mb-0">${page === 'index' ? 'Obrigado por visitar nosso site!' : 'A música continua atravessando gerações.'} <span class="purple">♥</span></p>
  <a class="purple" href="classica.html">Conheça a música clássica</a>
</div></footer>`;

const nav = document.querySelector('.rock-nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
