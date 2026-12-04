const tasks = [
  { number: '001', title: 'Финансовый дашборд', difficulty: 'Базовый', type: 'finance', size: '1440 × 900 px', description: 'Сетка, карточки и график' },
  { number: '002', title: 'Лендинг предмета', difficulty: 'Средний', type: 'shop', size: '1440 × 900 px', description: 'Типографика и композиция' },
  { number: '003', title: 'Экран путешествий', difficulty: 'Продвинутый', type: 'travel', size: '390 × 844 px', description: 'Мобильный экран и детали' }
];

const designs = {
  finance: `<div class="ref-canvas finance" role="img" aria-label="Референс финансового дашборда с тёмной боковой панелью, тремя показателями и линейным графиком"><aside class="fin-sidebar"><div class="fin-logo">balance<span>.</span></div><div class="fin-nav"><span class="active">Обзор</span><span>Транзакции</span><span>Аналитика</span><span>Настройки</span></div><div class="fin-bottom">© balance 2026</div></aside><div class="fin-main"><div class="fin-top"><span>Панель управления / Обзор</span><span class="fin-avatar">M</span></div><div class="fin-title">Доброе утро, Мария</div><div class="fin-sub">Вот что происходит с вашими финансами сегодня.</div><div class="fin-cards"><div class="fin-card featured"><div class="fin-label">Общий баланс</div><div class="fin-value">₽ 842 500</div><div class="fin-trend">↗ +12,8% за месяц</div></div><div class="fin-card"><div class="fin-label">Доходы</div><div class="fin-value">₽ 318 200</div><div class="fin-trend">↗ +8,2% за месяц</div></div><div class="fin-card"><div class="fin-label">Расходы</div><div class="fin-value">₽ 124 800</div><div class="fin-trend">↘ −3,1% за месяц</div></div></div><div class="fin-chart-area"><div class="fin-chart-head"><span>Динамика баланса</span><small>Последние 6 месяцев ⌄</small></div><svg class="fin-chart" viewBox="0 0 540 170" preserveAspectRatio="none" aria-hidden="true"><path class="gridline" d="M0 25H540M0 70H540M0 115H540M0 160H540"/><path class="area" d="M0 135 C32 130 44 112 72 117 S119 135 143 104 S186 116 214 90 S262 107 286 73 S334 93 358 62 S405 76 430 43 S488 56 540 22 L540 160H0Z"/><path class="line" d="M0 135 C32 130 44 112 72 117 S119 135 143 104 S186 116 214 90 S262 107 286 73 S334 93 358 62 S405 76 430 43 S488 56 540 22"/></svg></div></div></div>`,
  shop: `<div class="ref-canvas shop" role="img" aria-label="Референс минималистичного лендинга предмета с крупным заголовком и зелёной сумкой"><div class="shop-nav"><span class="shop-logo">form&function.</span><div class="shop-links"><span>Коллекция</span><span>История</span><span>Журнал</span></div><span class="shop-bag">↗</span></div><div class="shop-body"><div class="shop-copy"><span class="shop-edition">КОЛЛЕКЦИЯ / 2026</span><div class="shop-title">Вещи<br/>с <i>характером.</i></div><div class="shop-description">Продуманные формы для жизни в движении. Ничего лишнего, только ощущение.</div><span class="shop-cta">Смотреть коллекцию ↗</span></div><div class="shop-art"><div class="shop-object"></div><span class="shop-side-note">01 / THE EVERYDAY BAG</span></div></div><div class="shop-footer"><span>СОЗДАНО ДЛЯ КАЖДОГО ДНЯ</span><span>ЛИСТАЙТЕ, ЧТОБЫ УЗНАТЬ БОЛЬШЕ ↓</span></div></div>`,
  travel: `<div class="ref-canvas travel" role="img" aria-label="Референс мобильного приложения путешествий с поиском и карточкой горного направления"><div class="travel-backdrop-label">horizon.<small>Мобильное приложение</small></div><div class="phone"><div class="phone-top"><span>9:41</span><span>◔ ▰</span></div><div class="phone-kicker">ОТКРОЙТЕ ДЛЯ СЕБЯ</div><h4>Куда отправимся<br/>сегодня?</h4><div class="phone-search">⌕ &nbsp; Страна, город или место</div><div class="phone-tabs"><span>Популярное</span><span>Горы</span><span>Пляжи</span><span>Города</span></div><div class="travel-photo"></div><div class="travel-card-bottom"><div>Доломитовые Альпы<small>Италия · 7 дней</small></div><div class="travel-price">от € 890</div></div><div class="phone-footer"><span>⌂ Главная</span><span>♡ Избранное</span><span>◯ Профиль</span></div></div></div>`
};

const thumbnails = {
  finance: `<div class="mini-finance"><div class="mini-fin-sidebar"><b>balance.</b><i></i><i></i><i></i></div><div class="mini-fin-main"><small>Обзор / Финансы</small><strong>Доброе утро, Мария</strong><div class="mini-fin-cards"><span></span><span></span><span></span></div><svg viewBox="0 0 170 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 42 25 36 49 39 74 28 98 32 121 18 143 23 170 7"/></svg></div></div>`,
  shop: `<div class="mini-shop"><div class="mini-shop-left"><b>form&function.</b><strong>Вещи<br/>с характером.</strong><span>Смотреть коллекцию</span></div><div class="mini-shop-right"><i></i></div></div>`,
  travel: `<div class="mini-travel"><span>horizon.</span><div class="mini-phone"><small>9:41</small><strong>Куда<br/>отправимся<br/>сегодня?</strong><i></i><em></em><b>Доломитовые Альпы</b></div></div>`
};

const $ = (selector) => document.querySelector(selector);
const libraryDialog = $('#libraryDialog');
const referenceDialog = $('#referenceDialog');
let currentTask = 0;
let uploadUrl = null;

function renderTask(index) {
  currentTask = index;
  const task = tasks[index];
  $('#taskNumber').textContent = `№ ${task.number}`;
  $('#taskTitle').textContent = task.title;
  $('#difficultyBadge').textContent = task.difficulty;
  $('#referenceSize').textContent = task.size;
  $('#referenceDialogTitle').textContent = task.title;
  $('#referenceStage').innerHTML = designs[task.type];
  $('#largeReference').innerHTML = designs[task.type];
  document.querySelectorAll('.library-card').forEach((card, cardIndex) => {
    card.classList.toggle('selected', cardIndex === index);
    card.setAttribute('aria-pressed', String(cardIndex === index));
  });
}

function renderLibrary() {
  $('#libraryGrid').innerHTML = tasks.map((task, index) => `<button type="button" class="library-card" data-task="${index}" aria-label="Выбрать задание: ${task.title}"><div class="library-thumb">${thumbnails[task.type]}</div><div class="library-card-body"><div class="library-card-meta"><span>№ ${task.number}</span><span>${task.difficulty.toUpperCase()}</span></div><div class="library-card-title">${task.title}</div><div class="library-card-desc">${task.description}</div></div></button>`).join('');
  $('#libraryGrid').addEventListener('click', (event) => {
    const card = event.target.closest('[data-task]');
    if (!card) return;
    renderTask(Number(card.dataset.task));
    libraryDialog.close();
  });
}

$('#openLibrary').addEventListener('click', () => libraryDialog.showModal());
$('#openLibraryTop').addEventListener('click', () => libraryDialog.showModal());
$('#viewReference').addEventListener('click', () => referenceDialog.showModal());
$('#randomTask').addEventListener('click', () => {
  const next = (currentTask + 1 + Math.floor(Math.random() * (tasks.length - 1))) % tasks.length;
  renderTask(next);
});
document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));
[libraryDialog, referenceDialog].forEach((dialog) => dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); }));

const dropZone = $('#dropZone');
const fileInput = $('#fileInput');
const uploadMessage = $('#uploadMessage');
dropZone.addEventListener('click', (event) => { if (event.target !== fileInput) fileInput.click(); });
dropZone.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); fileInput.click(); } });
fileInput.addEventListener('change', () => { if (fileInput.files[0]) showFile(fileInput.files[0]); });
['dragenter', 'dragover'].forEach((name) => dropZone.addEventListener(name, (event) => { event.preventDefault(); dropZone.classList.add('drag-over'); }));
['dragleave', 'dragend'].forEach((name) => dropZone.addEventListener(name, (event) => { event.preventDefault(); if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove('drag-over'); }));
dropZone.addEventListener('drop', (event) => { event.preventDefault(); dropZone.classList.remove('drag-over'); if (event.dataTransfer.files[0]) showFile(event.dataTransfer.files[0]); });

function showFile(file) {
  const validType = file.type === 'image/png' || file.type === 'image/svg+xml' || /\.(png|svg)$/i.test(file.name);
  if (!validType) { uploadMessage.textContent = 'Загрузите файл SVG или PNG.'; return; }
  if (file.size > 10 * 1024 * 1024) { uploadMessage.textContent = 'Файл должен быть меньше 10 МБ.'; return; }
  uploadMessage.textContent = '';
  if (uploadUrl) URL.revokeObjectURL(uploadUrl);
  uploadUrl = URL.createObjectURL(file);
  $('#uploadedImage').src = uploadUrl;
  $('#uploadEmpty').hidden = true;
  $('#uploadPreview').hidden = false;
  $('#uploadStatus').innerHTML = '<span class="status-circle"></span> Макет загружен';
  $('#uploadStatus').style.color = '#3a6e43';
  $('#uploadStatus .status-circle').style.background = '#4f9d5a';
  $('#fileInfo').textContent = `${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} МБ`;
  $('#removeFile').hidden = false;
}

$('#removeFile').addEventListener('click', () => {
  if (uploadUrl) URL.revokeObjectURL(uploadUrl);
  uploadUrl = null;
  fileInput.value = '';
  $('#uploadedImage').removeAttribute('src');
  $('#uploadEmpty').hidden = false;
  $('#uploadPreview').hidden = true;
  $('#uploadStatus').innerHTML = '<span class="status-circle"></span> Ожидает загрузки';
  $('#uploadStatus').removeAttribute('style');
  $('#fileInfo').innerHTML = '<span class="foot-icon">↗</span> Экспортируйте готовый экран из вашего редактора';
  $('#removeFile').hidden = true;
  uploadMessage.textContent = '';
});

renderLibrary();
renderTask(0);

