/* Cowboy Dorms click tracking for Google Tag Manager (GTM-WQD38JJ7).
   Pushes whatsapp_click, call_click, booking_click and directions_click to dataLayer.
   It only listens: links and forms behave exactly as before. */
(function () {
  window.dataLayer = window.dataLayer || [];

  function eventFor(href) {
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return 'whatsapp_click';
    if (/^tel:/i.test(href)) return 'call_click';
    if (/^https?:\/\/([a-z0-9-]+\.)*(booking\.com|agoda\.com|hostelworld\.com|makemytrip\.com|goibibo\.com)\//i.test(href)) return 'booking_click';
    if (/^https?:\/\/((www\.)?google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl)/i.test(href)) return 'directions_click';
    return null;
  }

  // Where on the page the click happened, e.g. "floating_button", "menu", "hero", "faq".
  function locationOf(el) {
    var marked = el.closest('[data-link-location]');
    if (marked) return marked.getAttribute('data-link-location');
    if (el.closest('.float-wa')) return 'floating_button';
    if (el.closest('.mbar')) return 'mobile_bar';
    if (el.closest('nav')) return 'menu';
    if (el.closest('footer')) return 'footer';
    if (el.closest('header')) return 'hero';
    var section = el.closest('section');
    if (section) {
      var heading = section.querySelector('h1, h2');
      return section.id || section.getAttribute('aria-label') ||
             (heading ? heading.textContent.trim().slice(0, 60) : 'page_section');
    }
    return 'page';
  }

  function push(name, location) {
    window.dataLayer.push({ event: name, link_location: location });
  }

  function onClick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // middle click only
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    var name = eventFor(link.getAttribute('href'));
    if (name) push(name, locationOf(link));
  }

  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);

  // The availability forms send the enquiry to WhatsApp.
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (form && form.querySelector && form.querySelector('#guestName')) {
      push('whatsapp_click', 'booking_form');
    }
  }, true);
})();
