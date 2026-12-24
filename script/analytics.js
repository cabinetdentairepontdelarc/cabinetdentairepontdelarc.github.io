'use strict';

// Keep local previews private. The public site only enables analytics after opt-in.
if (location.protocol === 'https:') {
  const id = 'G-4SR59ZSDDK';
  const key = 'mesure-audience';
  const button = document.querySelector('.privacy');
  const preferences = document.querySelector('#preferences');

  function enableAnalytics() {
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    script.async = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', id);
    document.head.append(script);
  }

  button.hidden = false;
  button.addEventListener('click', () => {
    preferences.returnValue = '';
    preferences.showModal();
  });
  preferences.addEventListener('close', () => {
    const choice = preferences.returnValue;
    if (!choice || choice === localStorage.getItem(key)) return;
    localStorage.setItem(key, choice);
    if (choice === 'yes') enableAnalytics();
    else location.reload();
  });
  if (localStorage.getItem(key) === 'yes') enableAnalytics();
}
