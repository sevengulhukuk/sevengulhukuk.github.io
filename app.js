document.addEventListener('DOMContentLoaded', function () {
  var nav = document.getElementById('mainNav');
  var navToggle = document.getElementById('navToggleBtn');
  var topButton = document.getElementById('scrollToTopBtn');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(nav.classList.contains('open')));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  document.querySelectorAll('.faq-question').forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.closest('.faq-item');
      if (item) item.classList.toggle('active');
    });
  });

  if (topButton) {
    window.addEventListener('scroll', function () {
      topButton.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
    topButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var form = document.getElementById('contactForm');
  if (form) {
    var MAIL = 'muratsevengul70@gmail.com';
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('formAdSoyad').value.trim();
      var phone = document.getElementById('formTelefon').value.trim();
      var topicSelect = document.getElementById('formDavaTuru');
      var topic = topicSelect.options[topicSelect.selectedIndex].text;
      var message = document.getElementById('formMesaj').value.trim();
      var status = document.getElementById('formStatusMsg');
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.querySelector('span');
      function show(text, cls) {
        status.style.display = 'block';
        status.className = 'form-status ' + cls;
        status.textContent = text;
      }
      function mailtoFallback() {
        var body = ['Ad Soyad: ' + name, 'Telefon: ' + phone, 'Hukuki Konu: ' + topic, '', 'Mesaj:', message].join('\n');
        window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Web Sitesi Hukuki Danışma Talebi - ' + name) + '&body=' + encodeURIComponent(body);
      }
      btn.disabled = true;
      label.textContent = 'Gönderiliyor...';
      fetch('https://formsubmit.co/ajax/' + MAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Web Sitesi Hukuki Danışma Talebi - ' + name,
          _template: 'table',
          _captcha: 'false',
          'Ad Soyad': name,
          'Telefon': phone,
          'Hukuki Konu': topic,
          'Mesaj': message
        })
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (res && (res.success === true || res.success === 'true')) {
          form.reset();
          show('Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.', 'ok');
        } else {
          throw new Error('failed');
        }
      }).catch(function () {
        show('Talebiniz otomatik gönderilemedi. E-posta uygulamanız açılıyor, lütfen mesajı gönderin veya bizi arayın: 0 (232) 461 88 57', 'err');
        mailtoFallback();
      }).then(function () {
        btn.disabled = false;
        label.textContent = 'Talebi Gönder';
      });
    });
  }
});
