// Простая анимация появления при прокрутке
document.addEventListener('DOMContentLoaded', function() {
  const fadeElements = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });

  fadeElements.forEach(el => observer.observe(el));

  // Меню активной ссылки
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Анимация кнопок при наведении
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      btn.style.transform = 'scale(1.05)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'scale(1)';
    });
  });

  // Анимация зодиакальных знаков при клике
  const zodiacItems = document.querySelectorAll('.zodiac-item');
  zodiacItems.forEach(item => {
    item.addEventListener('click', () => {
      item.style.transform = 'scale(1.1) rotate(5deg)';
      setTimeout(() => {
        item.style.transform = 'scale(1) rotate(0)';
      }, 300);
    });
  });
});
// Переключение мобильного меню
const hamburger = document.getElementById('hamburger');
const dropdownMenu = document.getElementById('dropdownMenu');

hamburger.addEventListener('click', () => {
  dropdownMenu.classList.toggle('active');
});

// Автопрокрутка ленты времени
document.addEventListener('DOMContentLoaded', function() {
  const timeline = document.getElementById('astronomyTimeline');
  if (!timeline) return;

  let isUserScrolling = false;
  let scrollInterval;

  // Определить, если пользователь скроллит
  timeline.addEventListener('scroll', () => {
    isUserScrolling = true;
    clearTimeout(window.scrollTimeout);
    window.scrollTimeout = setTimeout(() => isUserScrolling = false, 2000);
  });

  // Автопрокрутка
  function autoScroll() {
    if (isUserScrolling) return;
    
    const maxScroll = timeline.scrollWidth - timeline.clientWidth;
    if (timeline.scrollLeft >= maxScroll) {
      timeline.scrollLeft = 0;
    } else {
      timeline.scrollBy({ left: timeline.clientWidth / 2, behavior: 'smooth' });
    }
  }

  // Запуск каждые 5 секунд
  scrollInterval = setInterval(autoScroll, 5000);

  // Остановить при взаимодействии с мышью
  timeline.addEventListener('mouseenter', () => clearInterval(scrollInterval));
  timeline.addEventListener('mouseleave', () => {
    scrollInterval = setInterval(autoScroll, 5000);
  });
});



// Обновление карты Stellarium при выборе города и времени
document.getElementById('locationPicker')?.addEventListener('change', updateStellarium);
document.getElementById('timePicker')?.addEventListener('change', updateStellarium);

function updateStellarium() {
  const selected = document.getElementById('locationPicker').value;
  const time = document.getElementById('timePicker').value || '22:00';
  const [hours, minutes] = time.split(':').map(Number);

  if (!selected) return;

  const [lat, lng] = selected.split(',');

  // URL для встраивания Stellarium Web
  const baseUrl = 'https://stellarium-web.org/embed?';
  const params = new URLSearchParams({
    lat: parseFloat(lat).toFixed(4),
    lng: parseFloat(lng).toFixed(4),
    // Настройки отображения
    constellations: true,
    constellationlabels: true,
    showstarlabels: true,
    gridlines_az: false,
    gridlines_eq: false,
    gridlines_gal: false,
    projection: 'stereo',
    constellationart: false,
    constellationboundaries: false,
    showday: false,
    showmoon: true,
    showecliptic: true,
    showmeridian: false,
    showhorizon: true,
    showcardinalpoints: true,
    showatmosphere: true,
    showgraticule: false,
    showgalaxy: false,
    shownebula: false,
    showopenclusters: false,
    showglobulars: false,
    showplanets: true,
    showcomets: false,
    showorbits: false,
    locale: 'en',
    // Время: сегодня + выбранное время
    date: new Date().toISOString().split('T')[0],
    time: `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`
  });

  const newUrl = baseUrl + params.toString();

  const iframe = document.getElementById('stellariumFrame');
  if (iframe) {
    iframe.src = newUrl;
  }
}