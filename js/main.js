/* THE EMBER HOUSE — main.js */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if(!header) return;
    if(window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');

    const backTop = document.querySelector('.back-to-top');
    if(backTop){
      if(window.scrollY > 700) backTop.classList.add('show');
      else backTop.classList.remove('show');
    }
  };
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---------- Mobile nav ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if(hamburger && mobileNav){
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  /* ---------- Back to top ---------- */
  const backTop = document.querySelector('.back-to-top');
  if(backTop){
    backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }

  /* ---------- Scroll reveal animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:.15});
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- Menu tabs ---------- */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuPanels = document.querySelectorAll('.menu-panel');
  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => t.classList.remove('active'));
      menuPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if(target) target.classList.add('active');
    });
  });

  /* ---------- Room filters ---------- */
  const roomFilters = document.querySelectorAll('.room-filter');
  const roomCards = document.querySelectorAll('.room-card');
  roomFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      roomFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      roomCards.forEach(card => {
        if(f === 'all' || card.dataset.category === f){
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ---------- Gallery filters ---------- */
  const galleryFilters = document.querySelectorAll('.gallery-filter');
  const galleryItems = document.querySelectorAll('.masonry-item');
  galleryFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      galleryItems.forEach(item => {
        if(f === 'all' || item.dataset.category === f){
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.querySelector('.lightbox');
  if(lightbox){
    const lightboxImg = lightbox.querySelector('img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const galleryLinks = Array.from(document.querySelectorAll('.masonry-item'));
    let currentIndex = 0;

    const openLightbox = (index) => {
      const visible = galleryLinks.filter(el => el.style.display !== 'none');
      const item = galleryLinks[index];
      if(!item) return;
      currentIndex = index;
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = img.alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    galleryLinks.forEach((item, i) => {
      item.addEventListener('click', () => openLightbox(i));
    });

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    const next = () => {
      let i = currentIndex;
      do { i = (i + 1) % galleryLinks.length; } while(galleryLinks[i].style.display === 'none' && i !== currentIndex);
      openLightbox(i);
    };
    const prev = () => {
      let i = currentIndex;
      do { i = (i - 1 + galleryLinks.length) % galleryLinks.length; } while(galleryLinks[i].style.display === 'none' && i !== currentIndex);
      openLightbox(i);
    };

    lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-next')?.addEventListener('click', next);
    lightbox.querySelector('.lightbox-prev')?.addEventListener('click', prev);
    lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if(!lightbox.classList.contains('open')) return;
      if(e.key === 'Escape') closeLightbox();
      if(e.key === 'ArrowRight') next();
      if(e.key === 'ArrowLeft') prev();
    });
  }

  /* ---------- Testimonial carousel ---------- */
  const slides = document.querySelectorAll('.review-slide');
  const dotsWrap = document.querySelector('.review-dots');
  if(slides.length){
    let current = 0;
    const dots = [];
    slides.forEach((s, i) => {
      const dot = document.createElement('button');
      if(i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => show(i));
      dotsWrap?.appendChild(dot);
      dots.push(dot);
    });
    function show(i){
      slides[current].classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current]?.classList.add('active');
    }
    document.querySelector('.review-next')?.addEventListener('click', () => show(current + 1));
    document.querySelector('.review-prev')?.addEventListener('click', () => show(current - 1));
    let auto = setInterval(() => show(current + 1), 6500);
    document.querySelector('.review-carousel')?.addEventListener('mouseenter', () => clearInterval(auto));
  }

  /* ---------- Room booking modal ---------- */
  const modalOverlay = document.querySelector('.modal-overlay');
  if(modalOverlay){
    const modalRoomName = modalOverlay.querySelector('#modalRoomName');
    const modalRoomPrice = modalOverlay.querySelector('#modalRoomPrice');
    const modalRoomInput = modalOverlay.querySelector('#modalRoomInput');
    document.querySelectorAll('.js-book-now').forEach(btn => {
      btn.addEventListener('click', () => {
        const room = btn.dataset.room;
        const price = btn.dataset.price;
        if(modalRoomName) modalRoomName.textContent = room;
        if(modalRoomPrice) modalRoomPrice.textContent = price;
        if(modalRoomInput) modalRoomInput.value = room;
        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    const closeModal = () => {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    };
    modalOverlay.querySelector('.modal-close')?.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => { if(e.target === modalOverlay) closeModal(); });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });

    const modalForm = modalOverlay.querySelector('form');
    modalForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      modalForm.style.display = 'none';
      modalOverlay.querySelector('.modal-success').style.display = 'block';
      setTimeout(() => {
        closeModal();
        modalForm.style.display = '';
        modalOverlay.querySelector('.modal-success').style.display = 'none';
        modalForm.reset();
      }, 2600);
    });
  }

  /* ---------- Reservation form ---------- */
  const reservationForm = document.querySelector('.reservation-form form');
  if(reservationForm){
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const successBox = document.querySelector('.form-success');
      reservationForm.style.display = 'none';
      if(successBox) successBox.classList.add('show');
      setTimeout(() => {
        reservationForm.reset();
        reservationForm.style.display = '';
        successBox?.classList.remove('show');
      }, 5000);
    });
  }

  /* ---------- Contact form ---------- */
  const contactForm = document.querySelector('.contact-form form');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const successBox = contactForm.parentElement.querySelector('.form-success');
      contactForm.style.display = 'none';
      if(successBox) successBox.classList.add('show');
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = '';
        successBox?.classList.remove('show');
      }, 5000);
    });
  }

  /* ---------- Ember particle canvas (hero) ---------- */
  const canvas = document.querySelector('.hero canvas');
  if(canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const ctx = canvas.getContext('2d');
    let w, h, particles;

    function resize(){
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function makeParticles(){
      particles = Array.from({length: 34}, () => ({
        x: Math.random() * w,
        y: h + Math.random() * h,
        r: 1 + Math.random() * 2.2,
        speed: .25 + Math.random() * .6,
        drift: (Math.random() - .5) * .4,
        alpha: .2 + Math.random() * .5
      }));
    }
    resize();
    makeParticles();
    window.addEventListener('resize', () => { resize(); });

    function tick(){
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.y -= p.speed;
        p.x += p.drift;
        if(p.y < -10){ p.y = h + 10; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230,180,100,${p.alpha})`;
        ctx.shadowColor = 'rgba(230,150,80,0.9)';
        ctx.shadowBlur = 8;
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ---------- Active nav link highlight ---------- */
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-desktop a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === current || (current === '' && href === 'index.html')){
      a.classList.add('active');
    }
  });

});
