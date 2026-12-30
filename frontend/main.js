// Стоимость работы в евро. Один прайс для обоих языков.
const rates = [
    [39, 'PC- und Laptop-Diagnose', 'Диагностика ПК и ноутбуков', 'Fehler eingrenzen und Reparaturmöglichkeiten erklären.', 'Поиск причины сбоя и подбор вариантов ремонта.'],
    [59, 'Windows installieren', 'Установка Windows', 'Neuinstallation mit Treibern und Updates.', 'Установка системы, драйверов и обновлений.'],
    [59, 'Linux einrichten', 'Установка Linux', 'Distribution auswählen, installieren und Geräte testen.', 'Подбор дистрибутива, установка и проверка устройств.'],
    [79, 'SSD einbauen und System klonen', 'Установка SSD и клонирование', 'Bestehendes System übertragen und Start prüfen.', 'Перенос системы на новый диск и проверка загрузки.'],
    [25, 'RAM erweitern', 'Увеличение оперативной памяти', 'Kompatibilität prüfen, Speicher einbauen und testen.', 'Проверка совместимости, установка и тест памяти.'],
    [49, 'Daten auf einen neuen PC übertragen', 'Перенос данных на новый ПК', 'Ausgewählte Ordner kopieren und Dateien prüfen.', 'Копирование выбранных папок и проверка файлов.'],
    [30, 'Datensicherung', 'Резервное копирование', 'Persönliche Dateien auf einem externen Laufwerk sichern.', 'Сохранение личных файлов на внешнем диске.'],
    [39, 'System optimieren', 'Оптимизация системы', 'Autostart prüfen und Speicherplatz freigeben.', 'Проверка автозагрузки и освобождение места на диске.'],
    [25, 'Software und Treiber', 'Программы и драйверы', 'Ein Programm oder einen Gerätetreiber installieren.', 'Установка одной программы или драйвера устройства.'],
    [599, 'Webdesign', 'Разработка сайта', 'Eine responsive Seite mit Kontaktbereich erstellen.', 'Одностраничный сайт с мобильной версией и контактами.'],
    [39, 'Domain und Hosting', 'Домен и хостинг', 'Domain verbinden und HTTPS einrichten.', 'Подключение домена и настройка HTTPS.'],
    [79, 'Basis-SEO', 'Базовая SEO-оптимизация', 'Seitentitel, Beschreibungen und Überschriften optimieren.', 'Настройка заголовков и метаописаний страниц.'],
    [29, 'Website-Pflege', 'Поддержка сайта', 'Kleine Text- oder Bildänderungen pro Auftrag.', 'Небольшие правки текста или изображений за одну заявку.']
];
const modal = document.querySelector('dialog');
const article = document.querySelector('article');
const closeButton = document.querySelector('#close');
const translated = [...document.querySelectorAll('[data-ru]')];
translated.forEach(el => el.dataset.de = el.textContent);
let ru = false;
const tr = (de, ruText) => ru ? ruText : de;
function language(lang) {
    ru = lang === 'ru';
    document.documentElement.lang = lang;
    document.title = tr('IT-Service Hamburg · Norderstedt', 'IT-сервис в Гамбурге и Нордерштедте');
    document.querySelector('meta[name=description]').content = tr('PC- und Laptop-Service, Datenübertragung und Webdesign in Hamburg und Norderstedt.', 'Помощь с ПК и ноутбуками, перенос данных и создание сайтов в Гамбурге и Нордерштедте.');
    translated.forEach(el => el.textContent = el.dataset[lang]);
    document.querySelectorAll('.languages button').forEach(el => el.setAttribute('aria-pressed', String(el.lang === lang)));
    closeButton.setAttribute('aria-label', tr('Schließen', 'Закрыть'));
    try { localStorage.setItem('it-lang', lang) } catch { }
}
function prices() {
    let result = '<p>' + tr('Richtpreise für die Arbeit. Anfahrt, Hardware, Lizenzen und laufende Anbietergebühren sind nicht enthalten. Den Gesamtpreis vereinbaren wir vorab.', 'Ориентировочная стоимость работы. Выезд, комплектующие, лицензии и регулярные платежи провайдерам оплачиваются отдельно. Общую сумму согласуем заранее.') + '</p>';
    rates.forEach(([price, de, russian, info, details], i) => {
        if (i === 0) result += '<h3>' + tr('PC & Laptop', 'ПК и ноутбуки') + '</h3>';
        if (i === 9) result += '<h3>' + tr('Webdesign & Hosting', 'Сайты и хостинг') + '</h3>';
        result += '<div class="row"><div>' + tr(de, russian) + '<small>' + tr(info, details) + '</small></div><b>' + tr('ab ', 'от ') + price + ' €</b></div>';
    });
    return result;
}
const pages = {
    services: prices,
    projects: () => tr(
        '<h3>Datentransfer für den PC-Wechsel</h3><p>Ein Python-Tool sucht nach doppelten Dateien, kopiert Ordner und vergleicht die Kopien mit den Originalen. So lassen sich Übertragungsfehler erkennen.</p><h3>Telegram-Bot für den IT-Service</h3><p>Der Prototyp bietet eine Auswahl zwischen PC & Laptop, Windows und Linux. Bei der Auswahl kann er den Service benachrichtigen.</p>',
        '<h3>Перенос данных на новый компьютер</h3><p>Утилита на Python находит дубликаты, копирует папки и сравнивает копии с оригиналами. Так можно заметить ошибки при переносе файлов.</p><h3>Telegram-бот для IT-сервиса</h3><p>Прототип предлагает выбрать тему обращения — ПК и ноутбуки, Windows или Linux. После выбора бот может уведомить мастера о новой заявке.</p>'),
    impressum: () => tr('<p>Entwurf. Name und Anschrift des Anbieters fehlen noch.</p>', '<p>Черновик. Нужно добавить имя и адрес владельца сайта.</p>'),
    datenschutz: () => tr('<p>Entwurf. Die Angaben zum Hosting und zur Verarbeitung von Anfragen fehlen noch. Die Sprachauswahl wird lokal im Browser gespeichert. Der Telegram-Link öffnet einen externen Dienst.</p>', '<p>Черновик. Нужно добавить сведения о хостинге и обработке обращений. Выбор языка сохраняется в браузере. Ссылка Telegram открывает внешний сервис.</p>')
};
function render() {
    const key = location.hash.slice(1);
    if (!Object.hasOwn(pages, key)) { modal.close(); return }
    document.querySelector('#heading').textContent = document.querySelector('a[href="#' + key + '"]').textContent;
    article.innerHTML = pages[key]() + '<p><a href="mailto:it.hamburg.norderstedt@gmail.com">it.hamburg.norderstedt@gmail.com</a></p>';
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
}
function dismiss() {
    modal.close();
    history.replaceState(null, '', location.href.split('#')[0]);
}
closeButton.onclick = dismiss;
modal.oncancel = e => { e.preventDefault(); dismiss() };
modal.onclick = e => { if (e.target === modal) dismiss() };
window.addEventListener('hashchange', render);
document.querySelectorAll('.languages button').forEach(el => el.onclick = () => language(el.lang));
let saved;
try { saved = localStorage.getItem('it-lang') } catch { }
language(saved === 'ru' ? 'ru' : 'de');
render();
