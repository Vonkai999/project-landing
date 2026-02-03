
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.globe-btn');
  const switcher = e.target.closest('.language-switcher');
  const menu = document.getElementById('languageMenu');

  if (!menu) return;

  if (btn) {
    menu.classList.toggle('open');
    return;
  }

  if (!switcher) {
    menu.classList.remove('open');
  }
});

const translations = {
  en: {
    welcome: "🌐 Welcome!",
    mainHeader: "Portfolio <br> Presentation",
    professionalTitle: "Optimizing Operations, <br> Maximizing Results",
    table: "Table of Contents",
    introBtn: "1. Introduction",
    skillsBtn: "2. Skills",
    projectsBtn: "3. Projects Overview",
    educationBtn: "4. Education",
    contactBtn: "5. Contact Information",
    aboutMe: "About Me",
    aboutMeText: "I take my assignments seriously and do everything I can <br> and even more.I am a detail-oriented project manager dedicated <br> to optimizing operations and driving efficiency. <br> With a versatile background across multiple industries, <br> I excel at adapting to new challenges and delivering <br>high-quality results through continuous growth and collaboration.",
    name: "I am Ruslan <br> Tsyhanok",
    projects: "Projects Overview",
    skills: "Skills",
    whatIOffer: "What I offer",
    quickLearner: "I'm a quick learner",
    inTime: "I always do everything in time",
    responsible: "Responsible and hardworking",
    communication: "Excellent communication and interpersonal skills",
    criticism: "I'm ready for criticism",
    team: "I respect the team atmosphere",
    education: "Education",
    skillbox: "Skillbox | Certified Frontend Developer | 2024",
    wsb: "WSB Merito | Former student of Marketing | 2027",
    email: "tsyhanok127@gmail.com",
    phone: "+48 515 002 199",
    location: "📍 Wroclaw, Poland"
  },
  es: {
    welcome: "🌐 ¡Bienvenido!",
    mainHeader: "Portafolio <br> Presentación",
    professionalTitle: "Optimizando Operaciones, <br> Maximizando Resultados",
    table: "Tabla de Contenidos",
    introBtn: "1. Introducción",
    skillsBtn: "2. Habilidades",
    projectsBtn: "3. Resumen de Proyectos",
    educationBtn: "4. Educación",
    contactBtn: "5. Información de Contacto",
    aboutMe: "Sobre mí",
    aboutMeText: "Tomo mis tareas en serio y hago todo lo posible <br> y aún más. Soy un gestor de proyectos orientado a los detalles, dedicado <br> a optimizar operaciones y mejorar la eficiencia. <br> Con experiencia versátil en múltiples industrias, <br> sobresalgo adaptándome a nuevos desafíos y entregando <br>resultados de alta calidad a través del crecimiento y la colaboración continua.",
    name: "Soy Ruslan <br> Tsyhanok",
    projects: "Resumen de Proyectos",
    skills: "Habilidades",
    whatIOffer: "Lo que ofrezco",
    quickLearner: "Aprendo rápido",
    inTime: "Siempre hago todo a tiempo",
    responsible: "Responsable y trabajador",
    communication: "Excelentes habilidades de comunicación e interpersonales",
    criticism: "Estoy listo para la crítica",
    team: "Respeto el ambiente de equipo",
    education: "Educación",
    skillbox: "Skillbox | Desarrollador Frontend Certificado | 2024",
    wsb: "WSB Merito | Ex estudiante de Marketing | 2027",
    email: "tsyhanok127@gmail.com",
    phone: "+48 515 002 199",
    location: "📍 Wroclaw, Polonia"
  },
  ru: {
    welcome: "🌐 Добро пожаловать!",
    mainHeader: "Портфолио <br> Презентация",
    professionalTitle: "Оптимизация процессов, <br> Максимизация результатов",
    table: "Содержание",
    introBtn: "1. Введение",
    skillsBtn: "2. Навыки",
    projectsBtn: "3. Обзор проектов",
    educationBtn: "4. Образование",
    contactBtn: "5. Контактная информация",
    aboutMe: "Обо мне",
    aboutMeText: "Я серьёзно отношусь к заданиям и делаю всё возможное <br> и даже больше. Я внимательный к деталям менеджер проектов, стремящийся <br> к оптимизации процессов и повышению эффективности. <br> Благодаря опыту в разных сферах, <br> легко адаптируюсь к новым задачам и добиваюсь <br>высоких результатов через постоянное развитие и командную работу.",
    name: "Я Руслан <br> Цыганок",
    projects: "Обзор проектов",
    skills: "Навыки",
    whatIOffer: "Что я предлагаю",
    quickLearner: "Я быстро учусь",
    inTime: "Всегда всё делаю вовремя",
    responsible: "Ответственный и трудолюбивый",
    communication: "Отличные коммуникативные и межличностные навыки",
    criticism: "Готов к критике",
    team: "Уважаю командную атмосферу",
    education: "Образование",
    skillbox: "Skillbox | Сертифицированный Frontend-разработчик | 2024",
    wsb: "WSB Merito | Бывший студент маркетинга | 2027",
    email: "tsyhanok127@gmail.com",
    phone: "+48 515 002 199",
    location: "📍 Вроцлав, Польша"
  },
  pl: {
    welcome: "🌐 Witamy!",
    mainHeader: "Portfolio <br> Prezentacja",
    professionalTitle: "Optymalizacja operacji, <br> Maksymalizacja wyników",
    table: "Spis treści",
    introBtn: "1. Wprowadzenie",
    skillsBtn: "2. Umiejętności",
    projectsBtn: "3. Przegląd projektów",
    educationBtn: "4. Edukacja",
    contactBtn: "5. Informacje kontaktowe",
    aboutMe: "O mnie",
    aboutMeText: "Poważnie podchodzę do zadań i robię wszystko, co w mojej mocy <br> i jeszcze więcej. Jestem skrupulatnym kierownikiem projektów, oddanym <br> optymalizacji operacji i zwiększaniu wydajności. <br> Dzięki wszechstronnemu doświadczeniu w różnych branżach, <br> świetnie radzę sobie z nowymi wyzwaniami i dostarczam <br>wysokiej jakości wyniki poprzez ciągły rozwój i współpracę.",
    name: "Jestem Ruslan <br> Tsyhanok",
    projects: "Przegląd projektów",
    skills: "Umiejętności",
    whatIOffer: "Co oferuję",
    quickLearner: "Szybko się uczę",
    inTime: "Zawsze robię wszystko na czas",
    responsible: "Odpowiedzialny i pracowity",
    communication: "Doskonałe umiejętności komunikacyjne i interpersonalne",
    criticism: "Jestem gotów na krytykę",
    team: "Szanuję atmosferę zespołu",
    education: "Edukacja",
    skillbox: "Skillbox | Certyfikowany Frontend Developer | 2024",
    wsb: "WSB Merito | Były student marketingu | 2027",
    email: "tsyhanok127@gmail.com",
    phone: "+48 515 002 199",
    location: "📍 Wrocław, Polska"
  }
};

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  localStorage.setItem("lang", lang);
  document.getElementById("languageMenu").classList.remove('open');
}


document.getElementById('languageMenu').addEventListener('click', function(e) {
  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) {
    setLanguage(langBtn.dataset.lang);
  }
});


const savedLang = localStorage.getItem("lang") || "en";
setLanguage(savedLang);


const rejectBtn = document.querySelector('.reject-btn');


const educationSection = document.getElementById('education');
const bottomBar = document.querySelector('.bottom-bar');

function getAreaBounds() {
    const educationRect = educationSection.getBoundingClientRect();
    const bottomRect = bottomBar.getBoundingClientRect();
    return {
        minX: educationRect.left,
        maxX: educationRect.right - rejectBtn.offsetWidth,
        minY: educationRect.top,
        maxY: bottomRect.top - rejectBtn.offsetHeight
    };
}

function moveRejectBtn() {
    const bounds = getAreaBounds();
    const viewportMaxX = window.innerWidth - rejectBtn.offsetWidth;
    const viewportMaxY = window.innerHeight - rejectBtn.offsetHeight;
    const minX = Math.max(bounds.minX, 0);
    const maxX = Math.min(bounds.maxX, viewportMaxX);
    const minY = Math.max(bounds.minY, 0);
    const maxY = Math.min(bounds.maxY, viewportMaxY);
    const randomX = Math.random() * (maxX - minX) + minX;
    const randomY = Math.random() * (maxY - minY) + minY;
    rejectBtn.style.left = randomX + 'px';
    rejectBtn.style.top = randomY + 'px';
}


moveRejectBtn();


document.addEventListener('mousemove', (e) => {
    const btnRect = rejectBtn.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    const distance = Math.sqrt((e.clientX - btnCenterX) ** 2 + (e.clientY - btnCenterY) ** 2);
    if (distance < 100) {
        moveRejectBtn();
    }
});
