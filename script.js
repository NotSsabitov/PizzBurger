/* script.js
   - Тут можно редактировать контактные данные, ссылки и тексты.
   - Галерея menu1..menu26 генерируется автоматически.
*/

/* =================== Настройки (редактируйте при необходимости) =================== */
const WHATSAPP_LINK = "https://api.whatsapp.com/send/?phone=77784948910&text&type=phone_number&app_absent=0";
const PHONE_TEL = "+87784948910";
/* ================================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // год в футере
  document.getElementById('year').textContent = new Date().getFullYear();

  // Навигация mobile toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Order button: плавный скролл + открыть WhatsApp (в новом окне)
  const orderBtn = document.getElementById('orderBtn');
  orderBtn.addEventListener('click', (e) => {
    // плавно скроллим к форме
    document.querySelector('#contacts').scrollIntoView({behavior:'smooth', block:'start'});
    // открываем WhatsApp в новой вкладке (через небольшую задержку, чтобы скролл начался)
    setTimeout(() => {
      window.open(WHATSAPP_LINK, '_blank', 'noopener');
    }, 350);
  });

  // Кнопка в форме "Заказать в WhatsApp"
  document.getElementById('orderWhats').addEventListener('click', () => {
    window.open(WHATSAPP_LINK, '_blank', 'noopener');
  });

  // Контактная кнопка в шапке (если есть) работает как якорь - handled by native href

  // Подгрузка галереи меню (menu1.png ... menu26.png)
  const gallery = document.getElementById('menuGallery');
  // Если у вас имена файлов другие — измените шаблон ниже
  for(let i=1;i<=26;i++){
    const img = document.createElement('img');
    img.src = `menu${i}.png`; // Положите menu1.png .. menu26.png рядом с index.html
    img.alt = `Меню ${i}`;
    img.className = 'animate';
    // при клике показываем увеличенную картинку в новом окне — простая реализация lightbox
    img.addEventListener('click', ()=> window.open(img.src, '_blank'));
    gallery.appendChild(img);
  }

  // Анимация при скролле - IntersectionObserver
  const animateTargets = document.querySelectorAll('.animate, .card, .hero-photo, .section-title, .menu-gallery img');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(ent => {
      if(ent.isIntersecting){
        ent.target.classList.add('in-view');
      }
    });
  }, {threshold:0.12});
  animateTargets.forEach(node => observer.observe(node));

  // Простая валидация/отправка формы (пример)
  window.submitOrder = function(e){
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const name = data.get('name') || 'Клиент';
    const phone = data.get('phone') || PHONE_TEL;
    const comment = data.get('comment') || '';
    // Здесь можно отправить данные на сервер через fetch() — пока покажем сообщение
    showInlineThanks(name);
    // Пример: открываем WhatsApp с предзаполненным сообщением (опционально)
    const waMessage = encodeURIComponent(`Здравствуйте, меня зовут ${name}. Я бы хотел(а) сделать заказ: ${comment}. Телефон: ${phone}`);
    // Откройте в новой вкладке (раскомментируйте, если нужно)
    // window.open(`${WHATSAPP_LINK}&text=${waMessage}`, '_blank');

    form.reset();
    return false;
  };

  // Показать "Спасибо" прямо на странице
  function showInlineThanks(name){
    const note = document.createElement('div');
    note.className = 'card';
    note.style.marginTop = '12px';
    note.style.textAlign = 'center';
    note.innerHTML = `<strong>Спасибо, ${escapeHtml(name)}!</strong><div style="color:var(--muted);margin-top:6px">Мы получили ваш заказ и скоро свяжемся.</div>`;
    const form = document.getElementById('orderForm');
    form.parentNode.insertBefore(note, form.nextSibling);
    // плавно показать
    note.classList.add('animate');
    setTimeout(()=>note.classList.add('in-view'),20);
  }

  // Escape для безопасности небольшого текста
  function escapeHtml(s){ return (''+s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
});

/* =================== Комментарии по редактированию (временно здесь) ===================
 - Поменять ссылку WhatsApp: отредактируйте WHATSAPP_LINK вверху script.js
 - Поменять телефон: PHONE_TEL вверху
 - Изменить текст "О нас" — в index.html в блоке .about-text
 - Картинки:
    avatar.jpeg        <-- аватар (круглый), положите рядом с index.html
    hero-photo.png     <-- крупная картинка в hero
    menu1.png ... menu26.png  <-- 26 фото меню
    акции.png          <-- фото для раздела Акции
 - Отправка формы сейчас показывает локальный "Спасибо". Для реальной отправки:
    - Подключите ваш бэкенд и замените функцию submitOrder чтобы делать fetch() на API.
====================================================================================== */
