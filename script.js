function updateClock() {
  const now = new Date();
  const timeStr = now.toISOString().split('T')[1].split('.')[0] + ' UTC';
  document.getElementById('hud-clock').textContent = timeStr;
}
setInterval(updateClock, 1000);
updateClock();

const translations = {
  ru: {
    nav_systems: "// СИСТЕМЫ",
    nav_status: "// СТАТУС",
    nav_footage: "// ЗАПИСИ",
    nav_support: "// ПОДДЕРЖКА",
    hero_tag: "STATUS: PRE-ALPHA // UNREAL ENGINE 5.7",
    hero_sub: "Тактический шутер от первого лица и симулятор службы безопасности на закрытой военной территории. Жёсткий устав, реалистичная баллистика, работа с рацией и цена каждой ошибки в условиях нарастающей тревоги.",
    btn_discord: "[ DISCORD-СЕРВЕР РАЗРАБОТКИ ]",
    btn_dalink: "[ ПОДДЕРЖАТЬ НА DALINK ]",
    sec_systems: "Ключевые системы",
    sys1_t: "True First Person",
    sys1_d: "Полноценное физическое тело персонажа без отдельной «летающей» пары рук. Ощущение веса снаряжения, честная работа с разгрузкой, ключ-картами и оружием.",
    sys2_t: "Детальная система ранений",
    sys2_d: "Никакой полоски HP. Учитываются объём крови, скорость кровопотери и болевой шок, влияющие на координацию, зрение и возможность продолжать патруль.",
    sys3_t: "Голосовая рация (Whisper)",
    sys3_d: "Распознавание тактических команд голосом. Запрашивай поддержку, докладывай обстановку на КПП и координируй действия по регламенту объекта.",
    sys4_t: "Патруль и режим объекта",
    sys4_d: "Закрытый военный городок и периметр. Проверка пропусков, досмотр, реагирование на нештатные ситуации и угрозы уровня РХБЗ.",
    sys5_t: "Тактическое снаряжение",
    sys5_d: "Прямое взаимодействие с подсумками, плитником, рацией и средствами защиты в реальном времени без перегруженных аркадных меню.",
    sys6_t: "Напряжение и неизвестность",
    sys6_d: "Холодный индустриальный реализм, ночные смены, звуковой дизайн на FMOD и постоянное чувство надвигающейся катастрофы.",
    sec_status: "Текущий прогресс",
    st_1: "Базовая система ранений (BloodVolume / PainShock / BleedingRate)",
    st_2: "Инвентарь, разгрузка и система взаимодействия (BPI_Interactable)",
    st_3: "Голосовое распознавание команд рации (Whisper Integration)",
    st_4: "Модульная оружейная система, баллистика и True First Person ADS",
    st_5: "Военный городок (4×4 км), патрульные маршруты и ИИ персонала",
    sec_footage: "Материалы с полигона",
    media_title: "[ СЛОТ ДЛЯ ТРЕЙЛЕРА ИЛИ СКРИНШОТОВ ИЗ UE 5.7 ]",
    media_sub: "Сюда можно вставить видео-фон с ночным дождём или галерею актуальных кадров билда.",
    sup_title: "Поддержать соло-разработку",
    sup_desc: "Проект создаётся в одиночку. Любая поддержка через DALink помогает с ассетами, звуком и развитием игры, а в Discord публикуются регулярные девлоги и закрытые тесты."
  },
  en: {
    nav_systems: "// SYSTEMS",
    nav_status: "// STATUS",
    nav_footage: "// FOOTAGE",
    nav_support: "// SUPPORT",
    hero_tag: "STATUS: PRE-ALPHA // UNREAL ENGINE 5.7",
    hero_sub: "A tactical first-person shooter and security simulator set inside a restricted military territory. Strict protocols, realistic ballistics, voice radio comms, and the high cost of mistakes under escalating threat.",
    btn_discord: "[ JOIN DEV DISCORD ]",
    btn_dalink: "[ SUPPORT ON DALINK ]",
    sec_systems: "Core Systems",
    sys1_t: "True First Person",
    sys1_d: "Full physical character body with no separate floating arms. Feel the weight of your gear while interacting directly with pouches, keycards, and weapons.",
    sys2_t: "Advanced Medical Protocol",
    sys2_d: "No arcade HP bar. Blood volume, bleed rate, and pain shock dynamically impact coordination, vision, and combat effectiveness.",
    sys3_t: "Voice Radio (Whisper)",
    sys3_d: "Real-time voice command recognition. Call for backup, report checkpoint status, and coordinate patrols according to facility regulations.",
    sys4_t: "Perimeter & Facility Security",
    sys4_d: "Closed military town and outer perimeter. Inspect IDs, conduct searches, and respond to security breaches and CBRN-level threats.",
    sys5_t: "Tactical Gear Interaction",
    sys5_d: "Physical interaction with your plate carrier, pouches, walkie-talkie, and protective gear without cluttered HUD menus.",
    sys6_t: "Tension & Dread",
    sys6_d: "Cold industrial realism, night shifts, FMOD audio design, and an ever-present sense of impending catastrophe.",
    sec_status: "Development Telemetry",
    st_1: "Core Wound System (BloodVolume / PainShock / BleedingRate)",
    st_2: "Inventory, Rig & Physical Interaction (BPI_Interactable)",
    st_3: "Voice Radio Command Recognition (Whisper Integration)",
    st_4: "Modular Weapon System, Ballistics & True First Person ADS",
    st_5: "Military Town (4×4 km), Patrol Routes & Personnel AI",
    sec_footage: "Field Footage",
    media_title: "[ SLOT FOR UE 5.7 TRAILER OR SCREENSHOTS ]",
    media_sub: "Drop in a looping night-rain gameplay video or an interactive screenshot gallery from the current build.",
    sup_title: "Support Solo Development",
    sup_desc: "Built by a solo developer. Any support via DALink goes directly toward assets, audio, and development, while Discord hosts regular devlogs and closed playtests."
  }
};

let currentLang = 'ru';
const langBtn = document.getElementById('lang-toggle');

langBtn.addEventListener('click', () => {
  currentLang = currentLang === 'ru' ? 'en' : 'ru';
  langBtn.textContent = currentLang === 'ru' ? 'EN' : 'RU';
  document.documentElement.lang = currentLang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[currentLang][key]) {
      el.textContent = translations[currentLang][key];
    }
  });
});
