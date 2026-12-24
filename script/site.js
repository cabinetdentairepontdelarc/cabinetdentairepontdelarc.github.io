'use strict';

function setupNavigation() {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const header = document.querySelector('.header');
  const isOpen = () => menu.getAttribute('aria-expanded') === 'true';
  const close = () => menu.setAttribute('aria-expanded', 'false');

  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!isOpen())));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && !nav.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      close();
      menu.focus();
    }
  });
  matchMedia('(max-width: 860px)').addEventListener('change', close);

  // The footer is usually too short to reach the top of the viewport.
  let current = -1;
  function highlight() {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const line = header.offsetHeight + Math.min(innerHeight * .25, 190);
    const index = bottom ? links.length - 1
      : sections.findLastIndex(section => section.getBoundingClientRect().top <= line);
    if (index === current || index < 0) return;
    if (current >= 0) links[current].removeAttribute('aria-current');
    links[index].setAttribute('aria-current', 'location');
    current = index;
  }
  links[0].removeAttribute('aria-current');
  addEventListener('scroll', highlight, { passive: true });
  addEventListener('resize', highlight);
  highlight();
}

function bindCarousel(container, count, update) {
  let index = 0;
  function move(delta) {
    index = (index + delta + count) % count;
    update(index);
  }
  container.querySelector('.next').addEventListener('click', () => move(1));
  container.querySelector('.previous').addEventListener('click', () => move(-1));
  container.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });

  let start;
  container.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  container.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) move(dx > 0 ? -1 : 1);
    start = null;
  });
  return () => move(-index);
}

function setupPhotos() {
  const showcase = document.querySelector('.showcase');
  const slides = [...showcase.querySelectorAll('.slide')];
  const first = slides[0];
  const reveal = () => first.classList.add('reveal');
  if (first.complete) reveal();
  else first.addEventListener('load', reveal, { once: true });

  bindCarousel(showcase, slides.length, index => {
    slides.forEach((photo, i) => {
      photo.classList.toggle('active', i === index);
      photo.setAttribute('aria-hidden', String(i !== index));
    });
    showcase.querySelector('.counter span').textContent = String(index + 1).padStart(2, '0');
    showcase.style.setProperty('--progress', (index + 1) / slides.length * 100 + '%');
    showcase.querySelector('[role=status]').textContent = slides[index].alt;
  });

  const gallery = document.querySelector('#gallery');
  const photos = [
    ...document.querySelectorAll('.photo-pair img'),
    ...slides,
    ...gallery.querySelector('template').content.querySelectorAll('img')
  ];
  const reset = bindCarousel(gallery, photos.length, index => {
    const photo = photos[index];
    const preview = gallery.querySelector('figure img');
    preview.src = photo.getAttribute('src');
    preview.alt = photo.alt;
    gallery.querySelector('figcaption').textContent = (index + 1) + ' / ' + photos.length + ' · ' + photo.alt;
  });
  document.querySelector('.open-gallery').addEventListener('click', () => {
    reset();
    gallery.showModal();
  });
  gallery.querySelector('.close').addEventListener('click', () => gallery.close());
  gallery.addEventListener('click', event => {
    if (event.target === gallery) gallery.close();
  });
}

setupNavigation();
setupPhotos();
document.querySelector('.save-contact').addEventListener('click', () => {
  document.querySelector('#contact-card').showModal();
});
