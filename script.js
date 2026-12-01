const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();


const typewriterText = document.querySelector('#typewriter-text');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typewriterText) {
  if (reduceMotion) {
    typewriterText.textContent = 'ICT & AI Solutions Developer building useful digital products.';
  } else {
    const phrases = [
      'ICT & AI Solutions',
      'Developer building',
      'useful digital products.'
    ];

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = true;

    const tick = () => {
      const phrase = phrases[phraseIndex];

      if (deleting) {
        charIndex--;
        typewriterText.textContent = phrase.slice(0, Math.max(0, charIndex));

        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 320);
          return;
        }

        setTimeout(tick, 42);
        return;
      }

      const nextPhrase = phrases[phraseIndex];
      charIndex++;
      typewriterText.textContent = nextPhrase.slice(0, charIndex);

      if (charIndex >= nextPhrase.length) {
        deleting = true;
        setTimeout(tick, 1150);
        return;
      }

      setTimeout(tick, 76);
    };

    setTimeout(tick, 1150);
  }
}


const aboutTypewriterText = document.querySelector('#about-typewriter-text');

if (aboutTypewriterText) {
  const aboutSentence = 'I like solving practical problems with technology people can actually use.';

  if (reduceMotion) {
    aboutTypewriterText.textContent = aboutSentence;
  } else {
    let aboutIndex = aboutSentence.length;
    let aboutDeleting = true;

    const aboutTick = () => {
      if (aboutDeleting) {
        aboutIndex--;
        aboutTypewriterText.textContent = aboutSentence.slice(0, Math.max(0, aboutIndex));

        if (aboutIndex <= 0) {
          aboutDeleting = false;
          setTimeout(aboutTick, 700);
          return;
        }

        setTimeout(aboutTick, 115);
        return;
      }

      aboutIndex++;
      aboutTypewriterText.textContent = aboutSentence.slice(0, aboutIndex);

      if (aboutIndex >= aboutSentence.length) {
        aboutDeleting = true;
        setTimeout(aboutTick, 1800);
        return;
      }

      setTimeout(aboutTick, 82);
    };

    setTimeout(aboutTick, 1800);
  }
}

// Accessible design-image lightbox: tap backdrop or close button; Escape and swipe down dismiss.
const lightbox = document.querySelector('#design-lightbox');
const lightboxImage = lightbox?.querySelector('.lightbox-image');
const closeLightbox = () => { if (!lightbox) return; lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); if (lightboxImage) lightboxImage.src=''; document.body.style.overflow=''; };
document.querySelectorAll('[data-lightbox]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); if (!lightbox || !lightboxImage) return; lightboxImage.src=link.href; lightboxImage.alt=link.querySelector('img')?.alt || 'Selected design'; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }));
lightbox?.querySelector('.lightbox-close')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeLightbox();});
let touchStartY=0; lightbox?.addEventListener('touchstart',event=>{touchStartY=event.changedTouches[0].clientY;},{passive:true}); lightbox?.addEventListener('touchend',event=>{if(event.changedTouches[0].clientY-touchStartY>70)closeLightbox();},{passive:true});


// Accessible project category filters.
const projectFilters = document.querySelectorAll('[data-filter]');
const projectCards = document.querySelectorAll('[data-project-card]');
projectFilters.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    projectFilters.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    projectCards.forEach(card => {
      const show = selected === 'all' || card.dataset.category === selected;
      card.hidden = !show;
    });
  });
});


// Keep the floating WhatsApp CTA out of the footer while preserving it elsewhere.
const stickyWhatsApp = document.querySelector('.sticky-whatsapp');
const siteFooter = document.querySelector('#site-footer');
if (stickyWhatsApp && siteFooter && 'IntersectionObserver' in window) {
  const footerVisibilityObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      stickyWhatsApp.classList.toggle('is-footer-visible', entry.isIntersecting);
    }
  }, { root: null, threshold: 0.01 });
  footerVisibilityObserver.observe(siteFooter);
}


// Add Daniel's profile photograph to the About section, never the hero.
const aboutIntro = document.querySelector('#about .about-intro');
if (aboutIntro && !aboutIntro.querySelector('.about-photo-card')) {
  const photoCard = document.createElement('figure');
  photoCard.className = 'about-photo-card';

  const photo = document.createElement('img');
  photo.src = 'assets/profile/daniel-obanda-profile.jpg';
  photo.alt = 'Portrait of Daniel Obanda Mabinda';
  photo.width = 320;
  photo.height = 420;
  photo.loading = 'lazy';
  photo.decoding = 'async';

  const caption = document.createElement('figcaption');
  caption.textContent = 'Daniel Obanda Mabinda';

  photoCard.append(photo, caption);
  const eyebrow = aboutIntro.querySelector('.eyebrow');
  if (eyebrow) eyebrow.after(photoCard);
  else aboutIntro.prepend(photoCard);
}

// Keep the profile photo crisp, contained and responsive.
const profileStyles = document.createElement('style');
profileStyles.textContent = `
  #about .about-photo-card {
    width: min(100%, 260px);
    aspect-ratio: 4 / 5;
    margin: 0 0 26px;
    overflow: hidden;
    border: 1px solid #e5e7eb;
    border-radius: 22px;
    background: #f4f5f7;
    box-shadow: 0 14px 34px rgba(15, 23, 42, .10);
  }
  #about .about-photo-card img {
    display: block;
    width: 100%;
    height: calc(100% - 43px);
    object-fit: cover;
    object-position: center 26%;
  }
  #about .about-photo-card figcaption {
    min-height: 43px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    color: #15171b;
    background: #fff;
    font: 700 .88rem 'Manrope', sans-serif;
  }
  @media (max-width: 680px) {
    #about .about-photo-card { width: min(100%, 220px); margin-bottom: 20px; }
  }
`;
document.head.append(profileStyles);
