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
      var extras = [];
      document.querySelectorAll('#extraFields [data-label]').forEach(function (el) {
        if (el.value && el.value.trim()) extras.push([el.getAttribute('data-label'), el.value.trim()]);
      });
      var status = document.getElementById('formStatusMsg');
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.querySelector('span');
      function show(text, cls) {
        status.style.display = 'block';
        status.className = 'form-status ' + cls;
        status.textContent = text;
      }
      function mailtoFallback() {
        var lines = ['Ad Soyad: ' + name, 'Telefon: ' + phone, 'Hukuki Konu: ' + topic];
        extras.forEach(function (x) { lines.push(x[0] + ': ' + x[1]); });
        var body = lines.concat(['', 'Mesaj:', message]).join('\n');
        window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Web Sitesi Hukuki Danışma Talebi - ' + name) + '&body=' + encodeURIComponent(body);
      }
      btn.disabled = true;
      label.textContent = 'Gönderiliyor...';
      var payload = {
        access_key: 'b307d171-ec01-4b02-a161-45edaabf7751',
        subject: 'Web Sitesi Hukuki Danışma Talebi - ' + name,
        from_name: 'Sevengül Hukuk Web Sitesi',
        'Ad Soyad': name,
        'Telefon': phone,
        'Hukuki Konu': topic
      };
      extras.forEach(function (x) { payload[x[0]] = x[1]; });
      payload['Mesaj'] = message;
      payload['KVKK Aydınlatma Metni'] = 'Okundu ve onaylandı';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (res && (res.success === true || res.success === 'true')) {
          form.reset();
          renderExtras('');
          show('Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.', 'ok');
        } else {
          throw new Error('failed');
        }
      }).catch(function () {
        show('Talebiniz otomatik gönderilemedi. E-posta uygulamanız açılıyor, lütfen mesajı gönderin veya bizi arayın: 0 (506) 764 35 49', 'err');
        mailtoFallback();
      }).then(function () {
        btn.disabled = false;
        label.textContent = 'Talebi Gönder';
      });
    });
  }

  /* Konuya göre ek sorular */
  var EXTRA = {
    bosanma: [
      { l: 'Evlilik süresi', t: 'select', o: ['1 yıldan az', '1-5 yıl', '5-10 yıl', '10 yıldan fazla'] },
      { l: 'Ortak çocuk var mı?', t: 'select', o: ['Evet', 'Hayır'] },
      { l: 'Eşler anlaşıyor mu?', t: 'select', o: ['Anlaşmalı olmak istiyoruz', 'Anlaşamıyoruz', 'Bilmiyorum'] }
    ],
    gayrimenkul: [
      { l: 'Uyuşmazlık türü', t: 'select', o: ['Tapu iptal / tescil', 'Ortaklığın giderilmesi', 'Kira / tahliye', 'Kentsel dönüşüm', 'Ecrimisil', 'Diğer'] },
      { l: 'Taşınmazın bulunduğu il / ilçe', t: 'text', p: 'Örn: İzmir / Bayraklı' }
    ],
    ceza: [
      { l: 'Sizin sıfatınız', t: 'select', o: ['Şüpheli / sanık', 'Mağdur / müşteki', 'Yakınıyım'] },
      { l: 'Dosyanın aşaması', t: 'select', o: ['Gözaltı / ifade öncesi', 'Soruşturma', 'Dava (kovuşturma)', 'Karar sonrası', 'Bilmiyorum'] },
      { l: 'Kişi tutuklu mu?', t: 'select', o: ['Hayır', 'Evet'] }
    ],
    is_hukuku: [
      { l: 'İş ilişkisi durumu', t: 'select', o: ['İşten çıkarıldım', 'İstifa ettim', 'Halen çalışıyorum'] },
      { l: 'İşten ayrılma tarihi', t: 'text', p: 'Örn: 15.11.2026' },
      { l: 'Toplam çalışma süresi', t: 'text', p: 'Örn: 4 yıl' }
    ],
    ticaret: [
      { l: 'Talebiniz', t: 'select', o: ['Sözleşme hazırlama / inceleme', 'Şirket kuruluşu / danışmanlık', 'Alacak / uyuşmazlık', 'Ortaklık uyuşmazlığı'] }
    ],
    icra: [
      { l: 'Alacağın dayanağı', t: 'select', o: ['Çek', 'Senet', 'Fatura / cari hesap', 'Kira', 'Mahkeme kararı', 'Diğer'] },
      { l: 'Yaklaşık alacak tutarı', t: 'text', p: 'Örn: 150.000 TL' },
      { l: 'Takip başlatıldı mı?', t: 'select', o: ['Hayır', 'Evet, borçlu itiraz etti', 'Evet, devam ediyor'] }
    ]
  };
  var extraBox = document.getElementById('extraFields');
  function renderExtras(key) {
    if (!extraBox) return;
    extraBox.innerHTML = '';
    (EXTRA[key] || []).forEach(function (f, i) {
      var wrap = document.createElement('div');
      wrap.className = 'form-group';
      var id = 'extra' + i;
      var label = document.createElement('label');
      label.setAttribute('for', id);
      label.textContent = f.l;
      var el;
      if (f.t === 'select') {
        el = document.createElement('select');
        var d = document.createElement('option');
        d.value = ''; d.textContent = 'Seçiniz (isteğe bağlı)';
        el.appendChild(d);
        f.o.forEach(function (o) { var op = document.createElement('option'); op.value = o; op.textContent = o; el.appendChild(op); });
      } else {
        el = document.createElement('input');
        el.type = 'text';
        if (f.p) el.placeholder = f.p;
      }
      el.id = id; el.className = 'form-control'; el.setAttribute('data-label', f.l);
      wrap.appendChild(label); wrap.appendChild(el);
      extraBox.appendChild(wrap);
    });
  }
  var topicEl = document.getElementById('formDavaTuru');
  if (topicEl) topicEl.addEventListener('change', function () { renderExtras(topicEl.value); });

  /* Çalışma saatine göre durum göstergesi (İstanbul saati, hafta içi 09:00-18:00) */
  var statusEl = document.getElementById('hoursStatus');
  function updateHours() {
    if (!statusEl) return;
    var open = false;
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var wd = '', hh = 0;
      parts.forEach(function (p) { if (p.type === 'weekday') wd = p.value; if (p.type === 'hour') hh = parseInt(p.value, 10) % 24; });
      open = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(wd) > -1 && hh >= 9 && hh < 18;
    } catch (e) { statusEl.style.display = 'none'; return; }
    statusEl.className = 'hours-status ' + (open ? 'is-open' : 'is-closed');
    statusEl.textContent = open ? 'Şu an açığız · 09:00–18:00' : 'Şu an mesai dışı · mesajınıza ilk iş günü dönülür';
  }
  updateHours();
  setInterval(updateHours, 60000);

  /* Bilgilendirme / çerez bildirimi */
  var consentKey = 'sevengul_bilgi_bildirimi';
  var seen = false;
  try { seen = localStorage.getItem(consentKey) === '1'; } catch (e) {}
  if (!seen) {
    var bar = document.createElement('div');
    bar.className = 'cookie-banner';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Çerez ve gizlilik bildirimi');
    bar.innerHTML = '<p>Bu site analiz veya reklam amaçlı çerez kullanmaz. Yazı tipleri ve harita gibi harici hizmetler yüklenebilir. Ayrıntılar için <a href="kvkk.html">KVKK Aydınlatma Metni</a>\'ni inceleyebilirsiniz.</p><button type="button">Anladım</button>';
    document.body.appendChild(bar);
    bar.querySelector('button').addEventListener('click', function () {
      try { localStorage.setItem(consentKey, '1'); } catch (e) {}
      bar.remove();
    });
  }
});
