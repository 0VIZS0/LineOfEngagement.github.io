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
        cam1_btn: "CAM_01 // КПП",
    cam2_btn: "CAM_02 // ПЕРИМЕТР",
    cam3_btn: "CAM_03 // СЕКТОР РХБЗ",
    cam1_label: "CAM_01 // КПП",
    cam2_label: "CAM_02 // ПЕРИМЕТР",
    cam3_label: "CAM_03 // СЕКТОР РХБЗ",
    cam1_desc: "Шлагбаум, проверка пропусков и досмотр транспорта.",
    cam2_desc: "Внешнее ограждение, ночной патрульный маршрут.",
    cam3_desc: "Зона ограниченного доступа. Обязательны средства защиты.",
    cam1_title: "НЕТ ВИДЕОСИГНАЛА // ЗАШИФРОВАННЫЙ ПОТОК",
    cam1_subtitle: "Сектор КПП-1: режим усиленного досмотра. Видеотрансляция ограничена протоколом безопасности объекта.",
    cam2_title: "СИГНАЛ ОСЛАБЛЕН // ПОМЕХИ ПОГОДЫ",
    cam2_subtitle: "Внешний периметр (Сектор-Б): плотные осадки, датчики движения в норме. Патруль на маршруте.",
    cam3_title: "ДОСТУП ОГРАНИЧЕН // УРОВЕНЬ ДОПУСКА 4",
    cam3_subtitle: "Изолированный контур РХБЗ: автоматическая блокировка шлюзов. Ожидание допуска командного центра.",
    btn_dossier: "[ ДОСЬЕ ОБЪЕКТА ]",
    dos_code: "БРИФИНГ // ДЛЯ СЛУЖЕБНОГО ПОЛЬЗОВАНИЯ",
    dos_close: "Закрыть",
    dos_title: "Досье объекта",
    dos_obj_t: "Объект",
    dos_obj_d: "Закрытый военный городок и периметр, 4×4 км",
    dos_role_t: "Роль",
    dos_role_d: "Сотрудник службы безопасности",
    dos_duty_t: "Задачи",
    dos_duty_d: "Проверка пропусков, досмотр, патрулирование, доклады по рации",
    dos_threat_t: "Угрозы",
    dos_threat_d: "Нештатные ситуации, в том числе уровня РХБЗ",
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
        cam1_btn: "CAM_01 // CHECKPOINT",
    cam2_btn: "CAM_02 // PERIMETER",
    cam3_btn: "CAM_03 // CBRN SECTOR",
    cam1_label: "CAM_01 // CHECKPOINT",
    cam2_label: "CAM_02 // PERIMETER",
    cam3_label: "CAM_03 // CBRN SECTOR",
    cam1_desc: "Barrier gate, ID checks and vehicle inspection.",
    cam2_desc: "Outer fence line, night patrol route.",
    cam3_desc: "Restricted zone. Protective equipment required.",
    cam1_title: "NO VIDEO FEED // ENCRYPTED STREAM",
    cam1_subtitle: "Checkpoint Alpha: heightened inspection protocol active. Live video stream restricted by facility security.",
    cam2_title: "SIGNAL DEGRADED // WEATHER INTERFERENCE",
    cam2_subtitle: "Outer Perimeter (Sector-B): heavy precipitation, motion sensors nominal. Patrol unit on route.",
    cam3_title: "ACCESS RESTRICTED // CLEARANCE LEVEL 4",
    cam3_subtitle: "CBRN Containment Zone: automated airlock seal engaged. Awaiting Command Center clearance.",
    btn_dossier: "[ SITE DOSSIER ]",
    dos_code: "BRIEFING // FOR OFFICIAL USE ONLY",
    dos_close: "Close",
    dos_title: "Site Dossier",
    dos_obj_t: "Site",
    dos_obj_d: "Closed military town and perimeter, 4×4 km",
    dos_role_t: "Role",
    dos_role_d: "Security service officer",
    dos_duty_t: "Duties",
    dos_duty_d: "ID checks, searches, patrols, radio reports",
    dos_threat_t: "Threats",
    dos_threat_d: "Security incidents, including CBRN-level",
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
    const translated = getTranslation(key);
    if (translated) {
      el.textContent = translated;
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', translations[currentLang][el.dataset.i18nAria]);
  });
});

// CCTV camera switcher
const camFrame = document.getElementById('cam-frame');
const camButtons = document.querySelectorAll('.cam-btn');

function getTranslation(key) {
  return translations[currentLang][key] || '';
}

function setI18nKey(id, key) {
  const el = document.getElementById(id);
  el.setAttribute('data-i18n', key);
  el.textContent = getTranslation(key);
}

camButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const cam = btn.dataset.cam;
    if (camFrame.dataset.cam === cam) return;

    camFrame.dataset.cam = cam;
    camButtons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    setI18nKey('cam-label', `cam${cam}_label`);
    setI18nKey('cam-desc', `cam${cam}_desc`);
    setI18nKey('cam-title', `cam${cam}_title`);
    setI18nKey('cam-subtitle', `cam${cam}_subtitle`);

    // Reflow between remove and add restarts the animation on rapid clicks
    camFrame.classList.remove('glitch');
    void camFrame.offsetWidth;
    camFrame.classList.add('glitch');
  });
});

camFrame.addEventListener('animationend', e => {
  if (e.animationName === 'glitch-noise') camFrame.classList.remove('glitch');
});

// Site dossier modal (Esc is handled natively by <dialog>)
const dossier = document.getElementById('dossier');
document.getElementById('dossier-open').addEventListener('click', () => dossier.showModal());

// Scroll reveal: the hidden state is added by JS, so content stays visible without it
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('main section:not(.hero)').forEach(section => {
    section.classList.add('reveal');
    revealObserver.observe(section);
  });
}

// Mechanical click SFX (off by default, choice is remembered)
const sfxBtn = document.getElementById('sfx-toggle');
let sfxOn = false;
let audioCtx = null;
try { sfxOn = localStorage.getItem('sfx') === 'on'; } catch (e) {}

function renderSfx() {
  sfxBtn.textContent = sfxOn ? 'SFX: ON' : 'SFX: OFF';
  sfxBtn.setAttribute('aria-pressed', String(sfxOn));
}

function playClick() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audioCtx = audioCtx || new Ctx();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const t = audioCtx.currentTime;
  const duration = 0.018;
  const buffer = audioCtx.createBuffer(1, duration * audioCtx.sampleRate, audioCtx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < channel.length; i++) {
    channel[i] = Math.random() * 2 - 1; // white noise -1..1
  }

  const source = audioCtx.createBufferSource();
  source.buffer = buffer;

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(950, t);

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.15, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.02);

  source.connect(filter).connect(gain).connect(audioCtx.destination);
  source.start(t);
  source.stop(t + duration);
}

sfxBtn.addEventListener('click', () => {
  sfxOn = !sfxOn;
  try { localStorage.setItem('sfx', sfxOn ? 'on' : 'off'); } catch (e) {}
  renderSfx();
});

// Registered after the toggle handler, so turning SFX on clicks and turning it off is silent
document.addEventListener('click', e => {
  if (sfxOn && e.target.closest('button, .btn')) playClick();
});

renderSfx();


async function loadDiscordWidget() {
  const guildId = '1578398833640210486';
  const apiUrl = 'https://discord.com' + '/api/guilds/' + guildId + '/widget.json';
  const countEl = document.getElementById('dc-count');
  const membersEl = document.getElementById('dc-members');

  try {
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error('Widget disabled');
    const data = await res.json();

    countEl.textContent = 'ONLINE: ' + (data.presence_count || 0);

    if (data.members && data.members.length > 0) {
      membersEl.innerHTML = data.members.slice(0, 6).map(m =>
        '<div class="dc-member">' +
          '<img src="' + m.avatar_url + '" alt="">' +
          '<span>' + m.username + '</span>' +
          '<span class="dc-member-status">' + m.status + '</span>' +
        '</div>'
      ).join('');
    } else {
      membersEl.innerHTML = '<div class="dc-placeholder">FREQ CLEAR // 0 ACTIVE OPERATORS</div>';
    }
  } catch (e) {
    countEl.textContent = 'NODE ACTIVE';
    membersEl.innerHTML = '<div class="dc-placeholder">DIRECT COMMS LINK READY</div>';
  }
}

loadDiscordWidget();
