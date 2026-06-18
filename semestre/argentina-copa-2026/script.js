// TODO: se adicionar novas seções, mantenha os links do menu com a classe .nav-link
// e use IDs correspondentes nas seções para o scroll suave funcionar.
// Exemplo: <a href="#pais" class="nav-link">País</a> e <section id="pais">.
class Carousel {
  constructor(element) {
    this.carousel = element;
    this.images = Array.from(this.carousel.querySelectorAll('img'));
    this.currentIndex = 0;
    this.autoPlayInterval = null;
    
    if (this.images.length > 0) {
      this.init();
    }
  }

  init() {
    this.createControls();
    this.showImage(0);
    this.startAutoPlay();
  }

  createControls() {
    const controlsContainer = document.createElement('div');
    controlsContainer.className = 'carousel-controls';
    
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-btn prev-btn';
    prevBtn.textContent = '❮';
    prevBtn.addEventListener('click', () => this.prevImage());
    
    const nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-btn next-btn';
    nextBtn.textContent = '❯';
    nextBtn.addEventListener('click', () => this.nextImage());
    
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';
    
    this.images.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => this.showImage(index));
      dotsContainer.appendChild(dot);
    });
    
    this.carousel.appendChild(controlsContainer);
    controlsContainer.appendChild(prevBtn);
    controlsContainer.appendChild(dotsContainer);
    controlsContainer.appendChild(nextBtn);
    
    this.dots = Array.from(dotsContainer.querySelectorAll('.carousel-dot'));
  }

  showImage(index) {
    this.currentIndex = (index + this.images.length) % this.images.length;
    
    this.images.forEach((img, i) => {
      img.classList.toggle('active', i === this.currentIndex);
    });
    
    this.dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === this.currentIndex);
    });
  }

  nextImage() {
    this.showImage(this.currentIndex + 1);
    this.resetAutoPlay();
  }

  prevImage() {
    this.showImage(this.currentIndex - 1);
    this.resetAutoPlay();
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      this.nextImage();
    }, 5000);
  }

  resetAutoPlay() {
    clearInterval(this.autoPlayInterval);
    this.startAutoPlay();
  }
}

// Inicializa comportamentos principais quando o DOM estiver pronto (carrossel, menu, formulário e modal)
document.addEventListener('DOMContentLoaded', () => {
  const carouselElement = document.querySelectorAll('carousel');
  carouselElement.forEach(el => new Carousel(el));

  // Menu toggle para mobile
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    // create backdrop element (lazy attach)
    const menuBackdrop = document.createElement('div');
    menuBackdrop.className = 'menu-backdrop';

    const openMenu = () => {
      navMenu.classList.add('active');
      menuToggle.classList.add('active');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.appendChild(menuBackdrop);
      // force a tick so transition works
      requestAnimationFrame(() => menuBackdrop.classList.add('visible'));
      document.body.classList.add('no-scroll');
    };

    const closeMenu = () => {
      navMenu.classList.remove('active');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuBackdrop.classList.remove('visible');
      document.body.classList.remove('no-scroll');
      menuBackdrop.addEventListener('transitionend', () => {
        if (menuBackdrop.parentNode) menuBackdrop.parentNode.removeChild(menuBackdrop);
      }, { once: true });
    };

    menuToggle.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) closeMenu(); else openMenu();
    });

    // close via backdrop click
    menuBackdrop.addEventListener('click', closeMenu);

    // Botão de fechar dentro do painel do menu (quando presente)
    const menuClose = document.querySelector('.menu-close');
    if (menuClose) menuClose.addEventListener('click', closeMenu);

    // ensure links close the menu using the same logic
    const navLinksInner = document.querySelectorAll('.cabecalho .nav-link');
    navLinksInner.forEach(link => link.addEventListener('click', () => {
      // allow default anchor scroll but close overlay
      closeMenu();
    }));
  }

  // Fechar menu ao clicar em um link e ativar scroll suave para a seção correspondente
  const navLinks = document.querySelectorAll('.cabecalho .nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.dataset.target || link.getAttribute('href')?.slice(1);
      const section = targetId ? document.getElementById(targetId) : null;
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
      if (navMenu) {
        navMenu.classList.remove('active');
      }
      if (menuToggle) {
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
      navLinks.forEach(navLink => navLink.classList.toggle('active', navLink === link));
    });
  });

  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = contactForm.querySelector('#name').value.trim();
      const choice = contactForm.querySelector('#choice').value.trim();
      if (!name || !choice) {
        formFeedback.textContent = 'Preencha seu nome e selecione um palpite antes de enviar.';
        formFeedback.classList.remove('hidden');
        return;
      }
      formFeedback.textContent = `Obrigado, ${name}! Seu palpite "${choice}" foi enviado com sucesso.`;
      formFeedback.classList.remove('hidden');
      contactForm.reset();
      setTimeout(() => formFeedback.classList.add('hidden'), 7000);
    });
  }

  /* Código para o modal dos Jogadores lendários */
  const players = {
    maradona: {
      name: 'Diego Maradona',
      number: '10',
      img: 'fotos/mara2.jfif',
      text: 'Diego Maradona foi um dos maiores jogadores da história do futebol. Nascido em 30 de outubro de 1960, em Buenos Aires, Argentina, destacou-se por sua incrível habilidade, visão de jogo e liderança. Conduziu a seleção argentina ao título da Copa do Mundo de 1986, tornando-se um ícone nacional. Durante sua carreira, brilhou em clubes como Argentinos Juniors, Boca Juniors, Barcelona e Napoli. Maradona faleceu em 25 de novembro de 2020, mas seu legado permanece vivo como uma das maiores lendas do esporte mundial.'
      
    },
    messi: {
      name: 'Lionel Messi',
      number: '10',
      img: 'fotos/goat2.jfif',
      text: 'Lionel Messi é considerado um dos maiores jogadores de futebol de todos os tempos. Nascido em 24 de junho de 1987, em Rosário, Argentina, destacou-se desde jovem por sua técnica, velocidade e capacidade de marcar gols. Ao longo da carreira, conquistou inúmeros títulos por clubes e pela seleção argentina, incluindo a Copa do Mundo de 2022. Reconhecido mundialmente por seu talento e consistência, Messi se tornou um símbolo do futebol moderno e uma das maiores lendas da história do esporte.'
    },
    batistuta: {
      name: 'Gabriel Batistuta',
      number: '9',
      img: 'fotos/bast2.jfif',
      text: 'Gabriel Batistuta foi um dos maiores atacantes da história do futebol argentino. Nascido em 1º de fevereiro de 1969, em Reconquista, Argentina, destacou-se por sua força física, precisão nas finalizações e poderoso chute. Durante sua carreira, brilhou principalmente pela seleção argentina e pela equipe da ACF Fiorentina, tornando-se um dos maiores artilheiros de sua geração. Conhecido como "Batigol", Batistuta marcou época nos anos 1990 e início dos anos 2000, sendo lembrado como uma das maiores lendas do futebol argentino.'
    }
  };

  const modal = document.getElementById('player-modal');
  if (modal) {
    const modalName = document.getElementById('modal-name');
    const modalImg = document.getElementById('modal-img');
    const modalText = document.getElementById('modal-text');
    const closeBtn = modal.querySelector('.modal-close');

    document.querySelectorAll('.open-history').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.player;
        const p = players[key];
        if (!p) return;
        modalName.textContent = p.name + ' ' + ('#' + p.number);
        modalImg.src = p.img;
        modalImg.alt = p.name;
        modalText.textContent = p.text;
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
        // move focus to modal for accessibility
        closeBtn.focus();
        document.body.classList.add('no-scroll');
      });
    });

    const closeModal = () => {
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('no-scroll');
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  }
});

/* Código para o modal dos Jogadores lendários */
document.addEventListener('DOMContentLoaded', () => {
  const players = {
    maradona: {
      name: 'Diego Maradona',
      number: '10',
      img: 'fotos/mara2.jfif',
      text: 'Diego Maradona foi um dos maiores jogadores da história do futebol. Nascido em 30 de outubro de 1960, em Buenos Aires, Argentina, destacou-se por sua incrível habilidade, visão de jogo e liderança. Conduziu a seleção argentina ao título da Copa do Mundo de 1986, tornando-se um ícone nacional. Durante sua carreira, brilhou em clubes como Argentinos Juniors, Boca Juniors, Barcelona e Napoli. Maradona faleceu em 25 de novembro de 2020, mas seu legado permanece vivo como uma das maiores lendas do esporte mundial.'
      
    },
    messi: {
      name: 'Lionel Messi',
      number: '10',
      img: 'fotos/goat2.jfif',
      text: 'Lionel Messi é considerado um dos maiores jogadores de futebol de todos os tempos. Nascido em 24 de junho de 1987, em Rosário, Argentina, destacou-se desde jovem por sua técnica, velocidade e capacidade de marcar gols. Ao longo da carreira, conquistou inúmeros títulos por clubes e pela seleção argentina, incluindo a Copa do Mundo de 2022. Reconhecido mundialmente por seu talento e consistência, Messi se tornou um símbolo do futebol moderno e uma das maiores lendas da história do esporte.'
    },
    batistuta: {
      name: 'Gabriel Batistuta',
      number: '9',
      img: 'fotos/bast2.jfif',
      text: 'Gabriel Batistuta foi um dos maiores atacantes da história do futebol argentino. Nascido em 1º de fevereiro de 1969, em Reconquista, Argentina, destacou-se por sua força física, precisão nas finalizações e poderoso chute. Durante sua carreira, brilhou principalmente pela seleção argentina e pela equipe da ACF Fiorentina, tornando-se um dos maiores artilheiros de sua geração. Conhecido como "Batigol", Batistuta marcou época nos anos 1990 e início dos anos 2000, sendo lembrado como uma das maiores lendas do futebol argentino.'
    }
  };

  const modal = document.getElementById('player-modal');
  if (!modal) return;
  const modalName = document.getElementById('modal-name');
  const modalImg = document.getElementById('modal-img');
  const modalText = document.getElementById('modal-text');
  const closeBtn = modal.querySelector('.modal-close');

  document.querySelectorAll('.open-history').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.player;
      const p = players[key];
      if (!p) return;
      modalName.textContent = p.name + ' ' + ('#' + p.number);
      modalImg.src = p.img;
      modalImg.alt = p.name;
      modalText.textContent = p.text;
      modal.classList.remove('hidden');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
});