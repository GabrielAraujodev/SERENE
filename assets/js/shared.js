// ===== Shared Components for Inner Pages =====

// Inject Navbar
function renderNavbar() {
  return `
  <nav class="navbar scrolled" id="navbar">
    <div class="container navbar-inner">
      <a href="../index.html" class="navbar-logo">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="14" r="13" stroke="currentColor" stroke-width="1.5"/>
          <path d="M14 6C14 6 8 12 8 16C8 19.3 10.7 22 14 22C17.3 22 20 19.3 20 16C20 12 14 6 14 6Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M14 12V18" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M11.5 15L14 12.5L16.5 15" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        SERENE
      </a>
      <ul class="navbar-links">
        <li><a href="../index.html#philosophy">Filosofia</a></li>
        <li><a href="../index.html#services">Cuidados Clínicos</a></li>
        <li><a href="../index.html#stats">Resultados</a></li>
        <li><a href="../index.html#testimonials">Depoimentos</a></li>
      </ul>
      <a href="../index.html#cta" class="btn btn-secondary">Agendar Consulta</a>
      <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>
  </nav>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="logo">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="currentColor" stroke-width="1.5"/>
              <path d="M14 6C14 6 8 12 8 16C8 19.3 10.7 22 14 22C17.3 22 20 19.3 20 16C20 12 14 6 14 6Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            SERENE
          </div>
          <p>Transformando vidas através da saúde integrativa. Ciência moderna, sabedoria ancestral, resultados reais.</p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">IN</a>
            <a href="#" aria-label="YouTube">YT</a>
            <a href="#" aria-label="Twitter">X</a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Cuidados</h4>
          <ul>
            <li><a href="../index.html#services">Meditação Clínica</a></li>
            <li><a href="../index.html#services">Fitoterapia</a></li>
            <li><a href="../index.html#services">Yoga Terapêutico</a></li>
            <li><a href="../index.html#services">Nutrição Funcional</a></li>
            <li><a href="../index.html#services">Biohacking</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Comunidade</h4>
          <ul>
            <li><a href="blog.html">Blog</a></li>
            <li><a href="podcast.html">Podcast</a></li>
            <li><a href="eventos.html">Eventos</a></li>
            <li><a href="retiros.html">Retiros</a></li>
            <li><a href="parcerias.html">Parcerias</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Empresa</h4>
          <ul>
            <li><a href="sobre.html">Sobre Nós</a></li>
            <li><a href="equipe.html">Equipe Clínica</a></li>
            <li><a href="carreiras.html">Carreiras</a></li>
            <li><a href="privacidade.html">Privacidade</a></li>
            <li><a href="termos.html">Termos de Uso</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Serene Wellness. Todos os direitos reservados.</span>
        <span>Feito com dedicação para o bem-estar</span>
      </div>
    </div>
  </footer>`;
}

// Init shared page components
document.addEventListener('DOMContentLoaded', () => {
  const navSlot = document.getElementById('nav-slot');
  const footerSlot = document.getElementById('footer-slot');
  if (navSlot) navSlot.innerHTML = renderNavbar();
  if (footerSlot) footerSlot.innerHTML = renderFooter();

  // Mobile Menu Toggle Logic
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navbarLinks = document.querySelector('.navbar-links');

  if (mobileMenuBtn && navbarLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navbarLinks.classList.toggle('active');
      mobileMenuBtn.classList.toggle('active');
      document.body.style.overflow = navbarLinks.classList.contains('active') ? 'hidden' : '';
    });

    navbarLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navbarLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
});
