/**
 * TCHE LANCHES — Script Principal
 * Funcionalidades: navbar scroll, menu mobile, abas cardápio,
 * scroll reveal, botão topo, animações.
 */

/* =========== NAVBAR: efeito de scroll =========== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });


/* =========== MENU MOBILE (hamburguer) =========== */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);

  // Bloqueia scroll do body quando menu aberto
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Fecha menu ao clicar em qualquer link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});


/* =========== ABAS DO CARDÁPIO =========== */
const tabBtns    = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    // Remove ativo de tudo
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    // Ativa o clicado
    btn.classList.add('active');
    const activeContent = document.getElementById(`tab-${target}`);
    activeContent.classList.add('active');

    // Re-dispara AOS nos itens recém-exibidos
    activeContent.querySelectorAll('[data-aos]').forEach(el => {
      el.classList.remove('aos-visible');
      // Pequeño delay para a animação de entrada funcionar
      setTimeout(() => el.classList.add('aos-visible'), 50);
    });
  });
});


/* =========== SCROLL REVEAL (AOS-lite) =========== */
/**
 * Observa elementos com [data-aos] e adiciona
 * a classe 'aos-visible' quando entram na viewport.
 */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.aosDelay || 0;

          setTimeout(() => {
            el.classList.add('aos-visible');
          }, parseInt(delay));

          // Para de observar após revelar
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

// Inicializa após DOM pronto
document.addEventListener('DOMContentLoaded', initScrollReveal);


/* =========== BOTÃO VOLTAR AO TOPO =========== */
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}, { passive: true });

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* =========== FAB WHATSAPP: pulsa depois de 3s =========== */
const fabWpp = document.getElementById('fabWpp');

// Mostra tooltip automaticamente na primeira visita (1x)
setTimeout(() => {
  if (!sessionStorage.getItem('fabShown')) {
    fabWpp.style.animation = 'none';
    fabWpp.style.transform = 'scale(1.18)';

    setTimeout(() => {
      fabWpp.style.transform = '';
      fabWpp.style.animation = '';
    }, 600);

    sessionStorage.setItem('fabShown', 'true');
  }
}, 3000);


/* =========== SCROLL SUAVE para links âncora =========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70; // altura da navbar
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});


/* =========== EFEITO PARALLAX LEVE no hero =========== */
const heroBg = document.querySelector('.hero-bg-pattern');

if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroBg.style.transform = `translateY(${y * 0.2}px)`;
  }, { passive: true });
}


/* =========== CONTADOR ANIMADO nas stats do hero =========== */
/**
 * Exemplo: se você adicionar um [data-count] nos elementos
 * de stat, o número sobe animado quando eles aparecem.
 * Aqui apenas garantimos que o rating e contagem estejam corretos.
 */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseFloat(counter.dataset.count);
    const isDecimal = target % 1 !== 0;
    let current = 0;
    const increment = target / 60;

    const tick = () => {
      current += increment;
      if (current < target) {
        counter.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        requestAnimationFrame(tick);
      } else {
        counter.textContent = isDecimal ? target.toFixed(1) : target;
      }
    };

    tick();
  });
}


/* =========== HIGHLIGHT do link ativo na navbar =========== */
/**
 * Observa as seções e destaca o link correspondente
 * na navbar conforme o usuário rola a página.
 */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinksAll.forEach(link => {
            link.classList.toggle(
              'active-link',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(section => observer.observe(section));
}

document.addEventListener('DOMContentLoaded', initActiveNav);


/* =========== LAZY LOAD de imagens =========== */
/**
 * Fallback caso o navegador não suporte loading="lazy"
 * (todos os modernos suportam, mas é boa prática).
 */
if ('loading' in HTMLImageElement.prototype === false) {
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  const imageObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imageObserver.observe(img));
}


/* =========== LOG DE PEDIDOS via WhatsApp =========== */
/**
 * Escuta cliques em botões de pedido e registra no console
 * (útil para futuros analytics / GTM).
 */
document.querySelectorAll('.btn-wpp, .nav-cta, .btn-primary').forEach(btn => {
  btn.addEventListener('click', () => {
    const label = btn.closest('[data-item]')?.dataset.item
      || btn.textContent.trim().substring(0, 30);
    console.log('[Tche Lanches] Clique pedido:', label);
  });
});