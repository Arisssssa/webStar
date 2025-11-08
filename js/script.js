// Простая анимация появления при прокрутке
// Обновление карты Stellarium при выборе города и времени
// Автопрокрутка ленты времени
// Анимации и меню
document.addEventListener('DOMContentLoaded', function() {
  // =================== АНИМАЦИИ И ОБЩИЕ ОБРАБОТЧИКИ ===================

  // Простая анимация появления при прокрутке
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

  // =================== ЛЕНТА ВРЕМЕНИ ===================
  const timeline = document.getElementById('astronomyTimeline');
  if (timeline) {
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
  }

  // =================== STELLARIUM WEB ===================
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

  // =================== ВЫПАДАЮЩЕЕ МЕНЮ (КНОПКА MENU) ===================
  const menuTrigger = document.getElementById('menuTrigger');
  const dropdownMenu = document.getElementById('dropdownMenu');

  if (menuTrigger && dropdownMenu) {
    menuTrigger.addEventListener('click', () => {
      dropdownMenu.classList.toggle('active');
    });

    // Закрытие при клике вне меню
    document.addEventListener('click', (e) => {
      if (!menuTrigger.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.remove('active');
      }
    });
  } else {
    console.log('Кнопка меню не найдена. Проверьте HTML.');
  }

  // =================== СРАВНЕНИЕ РАЗМЕРОВ (только на странице sizes.html) ===================
  if (window.location.pathname.includes('sizes.html')) {
    const objectSelector = document.getElementById('objectSelector');
    if (objectSelector) {
      objectSelector.addEventListener('change', updateSizeComparison);
    }
  }

  // =================== УДАЛЕНО: Старое меню и модальное окно ===================
  // Удаляем всё, что связано с kebabMenu, sizeComparisonBtn, openSizeComparisonModal
  // Код для этих элементов убран, так как теперь используется отдельная страница sizes.html

});


// =================== ФУНКЦИЯ ОБНОВЛЕНИЯ СРАВНЕНИЯ (должна быть вне DOMContentLoaded) ===================
function updateSizeComparison() {
  const selected = document.getElementById('objectSelector').value;
  const resultDiv = document.getElementById('comparisonResult');
  const animationDiv = document.getElementById('sizeAnimation');

  if (!selected) {
    resultDiv.innerHTML = '<p>Select an object to see its size comparison.</p>';
    animationDiv.style.backgroundImage = '';
    animationDiv.style.transform = 'scale(1)';
    animationDiv.style.opacity = '0';
    return;
  }

  // Данные о размерах (радиусы в километрах)
  const sizes = {
    earth: { radius: 6371, name: "Earth", color: "#2E8B57" },
    moon: { radius: 1737, name: "Moon", color: "#C0C0C0" },
    jupiter: { radius: 69911, name: "Jupiter", color: "#DAA520" },
    sun: { radius: 696340, name: "Sun", color: "#FFD700" },
    sirius: { radius: 1190000, name: "Sirius", color: "#FFFFFF" },
    andromeda: { radius: 110000 * 9460730472580.8, name: "Andromeda Galaxy", color: "#8A2BE2" } // в метрах
  };

  const baseObject = sizes[selected];
  let comparisonText = `<h3>${baseObject.name} compared to other objects:</h3><ul>`;

  for (let key in sizes) {
    if (key !== selected) {
      const ratio = (sizes[key].radius / baseObject.radius).toFixed(2);
      comparisonText += `<li>${sizes[key].name}: ${ratio}x ${baseObject.name}'s size</li>`;
    }
  }
  comparisonText += '</ul>';

  resultDiv.innerHTML = comparisonText;

  // Анимация изменения размера
  // Нормализуем размер для анимации, чтобы он был заметен
  // Берем логарифм отношения, чтобы сгладить огромные различия
  const logBaseRadius = Math.log(baseObject.radius);
  const logEarthRadius = Math.log(6371); // Базовый объект для нормализации
  let scale = Math.max(0.1, Math.min(2, (logBaseRadius - logEarthRadius) / 10 + 1)); // Пример нормализации

  // Альтернатива: просто масштаб относительно Земли, но с ограничением
  // const scale = Math.min(2, Math.max(0.1, baseObject.radius / 6371 * 0.5));

  animationDiv.style.backgroundImage = `radial-gradient(circle at 50% 50%, ${baseObject.color} 0%, transparent 70%)`;
  animationDiv.style.transform = `scale(${scale})`;
  animationDiv.style.opacity = '1';
}