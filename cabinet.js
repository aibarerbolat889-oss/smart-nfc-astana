var me=`<style>#generator-modal>.bento-card{padding:14px;max-height:96dvh;background:var(--shell-bg)}#editor-subtitle{font-size:14px;overflow-wrap:anywhere}#lock-admin-btn{white-space:nowrap;min-height:40px}.settings-list{display:flex;flex-direction:column;gap:9px;min-height:0;overscroll-behavior:contain}.settings-group{flex:none;background:var(--card-bg);border:1px solid var(--card-border);border-radius:20px}.setting+.setting{border-top:1px solid var(--card-border)}.setting>summary{display:flex;align-items:center;gap:12px;list-style:none;cursor:pointer;padding:12px 15px;font-size:15px;line-height:1.4;border-radius:16px}.setting>summary::-webkit-details-marker{display:none}.setting>summary:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}.setting>summary>svg{flex:none;width:22px;height:22px;fill:none;stroke:var(--text-muted);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.setting>summary small{display:block;font-size:12px;color:var(--text-secondary);font-weight:400}.setting>summary:after{content:"";margin-left:auto;width:9px;height:9px;flex:none;border:solid var(--text-muted);border-width:0 2px 2px 0;transform:rotate(-45deg)}.setting[open]>summary:after{transform:rotate(45deg);border-color:var(--accent)}.setting[open]>summary>svg{stroke:var(--accent)}.setting[open]>summary{background:var(--accent-soft);margin-bottom:12px}#generated-link-box{flex:none}.setting-body{padding:0 10px 12px;overflow-wrap:anywhere}.setting-body fieldset,.setting-body input,.setting-body select,.setting-body textarea{min-width:0;max-width:100%}.setting-body input:not([type=checkbox],[type=color]),.setting-body select,.setting-body textarea{font-size:16px}.setting-body label{font-size:13px}#setting-brand .flex,#accent-swatches{flex-wrap:wrap;row-gap:8px}#setting-blocks .grid{grid-template-columns:1fr}#setting-blocks label{justify-content:space-between;flex-direction:row-reverse;min-height:46px;font-size:14px;font-weight:600}#setting-blocks input{appearance:none;width:42px;height:25px;border-radius:24px;background:#89919d;cursor:pointer;padding:3px}#setting-blocks input:before{display:block;content:"";width:19px;height:19px;background:#fff;border-radius:50%}#setting-blocks input:checked{background:#198443}#setting-blocks input:checked:before{transform:translate(17px)}#publish-status:not(:empty){padding:6px}#apply-and-generate-btn{font-size:14px;flex:none}@media(max-width:380px){#setting-wifi .grid{grid-template-columns:1fr}}
</style><section id="admin-dashboard" hidden aria-labelledby="dashboard-title">
<header class="dashboard-header">
<div><p>Smart NFC Astana</p><h1 id="dashboard-title">Клиенттер</h1></div>
<button type="button" id="dashboard-logout">Шығу</button>
</header>
<button type="button" id="create-client" class="dashboard-primary">Жаңа клиент қосу</button>
<label class="pilot-control">Мекемені іздеу<input id="client-search" type="search" placeholder="Атауы, мекенжайы немесе ID"></label>
<p id="dashboard-status" role="status"></p>
<div id="dashboard-clients"></div>
</section>

<dialog id="client-dialog" class="cabinet-dialog" aria-labelledby="client-dialog-title">
<form id="client-form">
<h2 id="client-dialog-title">Жаңа клиент қосу</h2>
<div id="client-profile-fields">
<label>Мекеме атауы <input name="name" maxlength="120" required></label>
<label>Мекеме түрі <select id="new-business-type" name="type"></select></label>
<label>Санаты / қаласы <input name="subtitle" maxlength="120"></label>
<label>WhatsApp <input name="whatsapp" type="tel" maxlength="30"></label>
<label>2GIS сілтемесі <input name="gisUrl" type="url" maxlength="1500"></label>
</div>
<p id="client-form-status" role="status"></p>
<div class="cabinet-actions">
<button type="button" id="client-cancel">Бас тарту</button>
<button type="submit" class="dashboard-primary">Сақтау</button>
</div>
</form>
</dialog>

<dialog id="owner-password-dialog" class="cabinet-dialog" aria-labelledby="owner-password-title">
<form id="owner-password-form">
<h2 id="owner-password-title">Құпиясөзді өзгерту</h2>
<label>Қазіргі құпиясөз <input name="currentPassword" type="password" autocomplete="current-password" required></label>
<label>Жаңа құпиясөз <input name="newPassword" type="password" autocomplete="new-password" minlength="8" required></label>
<label>Жаңа құпиясөзді қайталау <input name="repeatPassword" type="password" autocomplete="new-password" minlength="8" required></label>
<p id="owner-password-status" role="status"></p>
<div class="cabinet-actions">
<button type="button" id="owner-password-cancel">Бас тарту</button>
<button type="submit" class="dashboard-primary">Сақтау</button>
</div>
</form>
</dialog>


<div id="pin-security-modal"
class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
<div id="pin-card-box" class="bento-card relative w-full max-w-xs rounded-3xl p-6 text-center shadow-2xl fade-in">
<button type="button" id="close-owner-login" aria-label="Қонақ бетіне қайту"
class="hidden w-9 h-9 rounded-full bg-slate-500/15 text-base font-bold"
style="position: absolute; top: .75rem; right: .75rem;">×</button>
<div id="pin-modal-lock-icon"
class="w-12 h-12 mx-auto mb-3 rounded-2xl accent-soft-bg border flex items-center justify-center accent-text cursor-pointer select-none active:scale-90 transition">
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
</svg>
</div>
<h3 id="login-title" class="font-display text-base font-bold">Жеке кабинетке кіру</h3>
<form id="pin-verify-form" class="mt-4 space-y-3">
<input type="email" id="admin-email" required placeholder="Email" aria-label="Email"
autocomplete="username" class="themed-input w-full px-3 py-3 rounded-2xl">
<input type="password" id="pin-code-input" required placeholder="Құпиясөз" aria-label="Құпиясөз"
autocomplete="current-password" class="themed-input w-full px-3 py-3 rounded-2xl">
<p id="pin-error-msg" role="alert" class="hidden text-xs font-semibold text-rose-500">
Email, құпиясөз және осы мекемеге кіру рұқсатын тексеріңіз.
</p>
<button type="submit"
class="w-full py-2.5 px-3 rounded-xl accent-bg font-bold text-xs shadow-md">Ашу</button>
</form>
</div>
</div>


<div id="generator-modal"
class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
<div
class="bento-card w-full max-w-[440px] rounded-t-3xl sm:rounded-3xl p-5 max-h-[92vh] flex flex-col shadow-2xl fade-in">
<div class="flex items-center justify-between pb-3 border-b shrink-0"
style="border-color: var(--modal-border);">
<div>
<h3 id="editor-title" class="font-display text-base font-bold accent-text">Бизнес баптаулары</h3>
<p id="editor-subtitle" class="text-[11px]" style="color: var(--modal-sub);">Әмбебап стиль, логотип және NFC
сілтеме</p>
</div>
<div class="flex items-center gap-1.5">
<button type="button" id="lock-admin-btn"
class="py-1.5 px-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-500 font-bold text-[11px] transition">🔒
Шығу</button>
<button type="button" data-close="generator-modal"
class="w-8 h-8 rounded-full bg-slate-500/15 hover:bg-slate-500/25 flex items-center justify-center text-sm">✕</button>
</div>
</div>

<div class="settings-list overflow-y-auto py-3.5">
<div class="settings-group">
<details class="setting" name="editor-sections" id="setting-about">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10 12 3 21 10V21H3Z M9 21V14H15V21"/></svg><strong>Мекеме туралы<small>Атауы, санаты, мекенжайы</small></strong></summary>
<div class="setting-body space-y-3">
<div>
<label for="inp-business-type" class="block text-xs font-semibold mb-1.5">Мекеме түрі</label>
<select id="inp-business-type" class="themed-input w-full rounded-xl px-3 py-2.5 text-sm"></select>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">Мекеме атауы
*</label>
<input type="text" id="inp-name" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">Санаты /
Қаласы</label>
<input type="text" id="inp-subtitle"
class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>
</div>
<fieldset class="p-3.5 rounded-2xl themed-input space-y-2.5">
<legend class="text-xs font-bold px-1">Мекеме туралы қосымша ақпарат</legend>
<p class="text-xs">Тек толтырылған жолдар қонақ бетінде көрінеді.</p>
<label for="inp-address" class="block text-xs">Мекенжай</label>
<input id="inp-address" type="text" maxlength="250" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
<label for="inp-hours" class="block text-xs">Жұмыс уақыты</label>
<input id="inp-hours" type="text" maxlength="160" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
<label for="inp-info-note" class="block text-xs">Қосымша мәтін</label>
<textarea id="inp-info-note" rows="3" maxlength="500" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs"></textarea>
</fieldset>
</div>
</details>
<details class="setting" name="editor-sections" id="setting-brand">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c3 0 0-6 4-6h2c6 0 3-12-6-12Z M7 12h.4 M10 8h.4 M15 8h.4"/></svg><strong>Дизайн және логотип<small>Тақырып, түс және сурет</small></strong></summary>
<div class="setting-body space-y-3">
<div class="p-3.5 rounded-2xl themed-input space-y-3">
<div class="flex items-center justify-between">
<span class="text-xs font-bold">🎨 Дизайн және бренд түсі</span>
<div class="inline-flex rounded-xl p-0.5 border" style="border-color: var(--modal-border);">
<button type="button" id="theme-dark-btn"
class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition">🌙 Қараңғы</button>
<button type="button" id="theme-light-btn"
class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition">☀️ Ашық</button>
</div>
</div>
<div class="flex items-center justify-between gap-2">
<div id="accent-swatches" class="flex items-center gap-2">
<button type="button" data-color="#D4AF37"
class="w-7 h-7 rounded-full border-2 border-white shadow"
style="background:#D4AF37;"></button>
<button type="button" data-color="#10B981"
class="w-7 h-7 rounded-full border-2 border-transparent shadow"
style="background:#10B981;"></button>
<button type="button" data-color="#2563EB"
class="w-7 h-7 rounded-full border-2 border-transparent shadow"
style="background:#2563EB;"></button>
<button type="button" data-color="#F43F5E"
class="w-7 h-7 rounded-full border-2 border-transparent shadow"
style="background:#F43F5E;"></button>
<button type="button" data-color="#8B5CF6"
class="w-7 h-7 rounded-full border-2 border-transparent shadow"
style="background:#8B5CF6;"></button>
</div>
<label class="inline-flex items-center gap-1.5 text-[11px] font-medium cursor-pointer">
<span>Басқа:</span>
<input type="color" id="inp-accent-picker" value="#D4AF37"
class="w-7 h-7 rounded cursor-pointer bg-transparent border-0">
</label>
</div>
</div>

<div class="p-3.5 rounded-2xl themed-input space-y-2.5">
<div class="flex items-center justify-between">
<span class="text-xs font-bold">🖼️ Компания логотипі</span>
<button type="button" id="clear-logo-btn"
class="text-[11px] text-rose-500 hover:underline">Өшіру (Монограмма)</button>
</div>
<input type="url" id="inp-logo-url" placeholder="Логотип суретінің URL сілтемесі (https://...)"
class="themed-input w-full rounded-xl px-3 py-2 text-xs">
<label
class="block w-full py-2 px-3 rounded-xl border border-dashed text-center text-[11px] font-semibold cursor-pointer hover:opacity-80 transition"
style="border-color: var(--accent-border); color: var(--accent);">
📁 Құрылғыдан сурет жүктеу
<input type="file" id="inp-logo-file" accept="image/*" class="hidden">
</label>
</div>
</div>
</details>
<details class="setting" name="editor-sections" id="setting-gis">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 15 8.5 22 9.5 17 14.5 18 21.5 12 18 6 21.5 7 14.5 2 9.5 9 8.5Z"/></svg><strong>2GIS және бонус<small>Сілтеме және сыйлық мәтіні</small></strong></summary>
<div class="setting-body space-y-3">
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">2GIS сілтемесі
*</label>
<input type="url" id="inp-gis" placeholder="https://2gis.kz/astana/firm/…" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">Сыйлық / Бонус
баннері</label>
<textarea id="inp-bonus" rows="2"
class="themed-input w-full rounded-xl px-3 py-2 text-xs"></textarea>
</div>
</div>
</details>
</div>
<div class="settings-group">
<details class="setting" name="editor-sections" id="setting-menu">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 3V8Q4 12 7 12T10 8V3M7 3V21M19 21V3Q14 5 15 14H19"/></svg><strong>Мәзір және баға<small>Санаттар, бағалар, суреттер</small></strong></summary>
<div class="setting-body space-y-3">
<fieldset class="p-3.5 rounded-2xl themed-input space-y-2">
<legend class="text-xs font-bold px-1">Мәзір / Прайс</legend>
<div id="menu-categories" class="menu-categories"></div>
<div class="menu-category-actions">
<button id="add-menu-category" type="button" class="menu-editor-button">+ Санат қосу</button>
<button id="save-menu-categories" type="button" class="menu-editor-button accent-bg">Мәзірді сақтау</button>
</div>
<p id="menu-editor-status" class="text-sm" role="status"></p>
<template id="menu-category-template">
<details class="menu-category" name="menu-editor-category">
<summary class="menu-category-summary"></summary>
<div class="menu-category-content">
<label>Санат атауы<input class="category-name themed-input" maxlength="80" placeholder="Мысалы, Сусындар"></label>
<div class="menu-dishes"></div>
<div class="menu-category-actions">
<button type="button" class="add-dish menu-editor-button">+ Тағам қосу</button>
<button type="button" class="delete-category menu-editor-button">Санатты алып тастау</button>
</div>
</div>
</details>
</template>
<template id="menu-dish-template">
<div class="menu-dish">
<label>Тағам атауы<input class="dish-name themed-input" maxlength="120"></label>
<label>Бағасы<span class="dish-price-control"><input class="dish-price themed-input" inputmode="numeric" maxlength="9"><span aria-hidden="true">₸</span></span></label>
<button type="button" class="delete-dish menu-editor-button" aria-label="Тағамды алып тастау">×</button>
</div>
</template>
<details id="legacy-menu-text">
<summary>Мәзірді мәтінмен жазу</summary>
<label for="inp-menu-text" class="block text-xs">Мәзір мәтіні</label>
<textarea id="inp-menu-text" rows="5" maxlength="10000" placeholder="Мысалы: Латте — 1 500 ₸"
class="themed-input w-full rounded-xl px-3 py-2.5 text-xs"></textarea>
</details>
<label for="inp-menu-url" class="block text-xs">Мәзір сілтемесі</label>
<input type="url" id="inp-menu-url" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
<label for="inp-menu-images" class="block text-xs">Мәзір суреттері (5-ке дейін)</label>
<input type="file" id="inp-menu-images" accept="image/jpeg,image/png,image/webp" multiple
class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
<p id="menu-upload-status" role="status" class="text-xs"></p>
<ul id="menu-upload-list" class="space-y-2"></ul>
</fieldset>
</div>
</details>
<details class="setting" name="editor-sections" id="setting-contact">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4H21V17H10L4 21V17H3Z M7 9H17 M7 13H13"/></svg><strong>Байланыс және желілер<small>WhatsApp, Instagram, TikTok</small></strong></summary>
<div class="setting-body space-y-3">
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">WhatsApp нөмірі
(77...) *</label>
<input type="text" id="inp-wa" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">Instagram
сілтемесі</label>
<input type="url" id="inp-ig" class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>

<div class="space-y-2">
<label for="inp-tiktok" class="block text-xs">TikTok сілтемесі</label>
<input type="url" id="inp-tiktok" maxlength="512" placeholder="https://www.tiktok.com/@..."
class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>
</div>
</details>
<details class="setting" name="editor-sections" id="setting-wifi">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 8Q12 -1 22 8M5 12Q12 5 19 12M8 16Q12 12 16 16M12 20h.2"/></svg><strong>Wi-Fi<small>Желі атауы мен құпиясөзі</small></strong></summary>
<div class="setting-body space-y-3">
<div class="grid grid-cols-2 gap-2.5">
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">Wi-Fi атауы</label>
<input type="text" id="inp-wifi-name"
class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>
<div>
<label class="block text-[11px] mb-1" style="color: var(--modal-sub);">Wi-Fi
құпиясөзі</label>
<input type="text" id="inp-wifi-pass"
class="themed-input w-full rounded-xl px-3 py-2.5 text-xs">
</div>
</div>
</div>
</details>
</div>
<div class="settings-group">
<details class="setting" name="editor-sections" id="setting-blocks">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z"/></svg><strong>Басты бет блоктары<small>Блоктарды қосу немесе өшіру</small></strong></summary>
<div class="setting-body space-y-3">
<div class="grid grid-cols-2 gap-2 text-xs">
<label class="flex items-center gap-2 p-2 rounded-xl border cursor-pointer"
style="border-color: var(--modal-border);">
<input type="checkbox" id="blk-bonus" class="accent-amber-500 rounded" checked>
<span>🎁 Бонус баннері</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-xl border cursor-pointer"
style="border-color: var(--modal-border);">
<input type="checkbox" id="blk-rating" class="accent-amber-500 rounded" checked>
<span>⭐ 2GIS / Бағалау</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-xl border cursor-pointer"
style="border-color: var(--modal-border);">
<input type="checkbox" id="blk-menu" class="accent-amber-500 rounded" checked>
<span>📋 Мәзір / Прайс</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-xl border cursor-pointer"
style="border-color: var(--modal-border);">
<input type="checkbox" id="blk-wifi" class="accent-amber-500 rounded" checked>
<span>📶 Wi-Fi</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-xl border cursor-pointer"
style="border-color: var(--modal-border);">
<input type="checkbox" id="blk-instagram" class="accent-amber-500 rounded" checked>
<span>📸 Instagram</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-xl border cursor-pointer"
style="border-color: var(--modal-border);">
<input type="checkbox" id="blk-tiktok" class="accent-amber-500 rounded">
<span>♪ TikTok</span>
</label>
<label class="flex items-center gap-2 p-2 rounded-xl border cursor-pointer"
style="border-color: var(--modal-border);">
<input type="checkbox" id="blk-whatsapp" class="accent-amber-500 rounded" checked>
<span>💬 WhatsApp</span>
</label>
</div>
</div>
</details>
<details class="setting" name="editor-sections" id="setting-security">
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 10H19V21H5Z M8 10V7a4 4 0 1 1 8 0V10M12 15V17"/></svg><strong>Қауіпсіздік<small>Мекеме ID және кіру баптаулары</small></strong></summary>
<div class="setting-body space-y-3">
<button type="button" id="owner-password-open" class="hidden themed-input w-full py-2 rounded-xl text-xs font-bold">Құпиясөзді өзгерту</button>
<p id="editing-business-id" class="text-xs"></p>
<fieldset id="owner-binding" class="hidden space-y-2">
<label for="owner-uid" class="block text-xs font-semibold">Мекеме иесінің Firebase UID мәні</label>
<input id="owner-uid" type="text" maxlength="128" autocomplete="off"
class="themed-input w-full px-3 py-2 rounded-xl text-xs">
<p class="text-xs">Рұқсатты алып тастау үшін өрісті бос қалдырып, сақтаңыз.</p>
<button type="button" id="save-owner-btn" class="themed-input w-full py-2 rounded-xl text-xs font-bold">Иесінің рұқсатын сақтау</button>
<p id="owner-status" role="status" class="text-xs"></p>
</fieldset>
<button type="button" id="previous-profile" class="hidden themed-input w-full rounded-xl py-2">Алдыңғы нұсқаны жүктеу</button>
</div>
</details>
</div>
<div id="generated-link-box" class="hidden p-3.5 rounded-2xl themed-input border space-y-2 fade-in"
style="border-color: var(--accent-border);">
<div class="flex items-center justify-between">
<span class="text-xs font-bold accent-text">🔗 Дайын NFC-сілтеме:</span>
<span id="nfc-bytes-badge"
class="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500">0
байт</span>
</div>
<input type="text" id="generated-url-output" readonly
class="themed-input w-full rounded-xl px-2.5 py-2 text-[11px] font-mono">
<button type="button" id="copy-nfc-url-btn"
class="w-full py-2.5 px-3 rounded-xl bg-[#26B34B] hover:bg-[#209e41] active:scale-[0.99] text-white font-bold text-xs transition">🔗
NFC сілтемені көшіру</button>
</div>

</div>
<p id="publish-status" role="status" class="text-xs"></p>

<button type="button" id="apply-and-generate-btn"
class="w-full py-3.5 px-4 rounded-2xl accent-bg active:scale-[0.99] font-extrabold text-xs sm:text-sm transition shadow-lg">Сақтау
және NFC сілтемесін жасау</button>
</div>
</div>
`;function pe(e){try{let t=new URL(e);return["http:","https:"].includes(t.protocol)&&!t.username&&!t.password?t.href:""}catch{return""}}function ee(e){let t=pe(e);if(!t)return"";let n=new URL(t);return n.protocol==="https:"&&/(^|\.)tiktok\.com$/.test(n.hostname)?t:""}function te(e){if(typeof e!="string"||!e||e.length>6e4)return[];try{let t=JSON.parse(e);return Array.isArray(t)?t.flatMap(n=>{if(typeof n?.name!="string"||!n.name.trim()||!Array.isArray(n.items))return[];let o=n.items.filter(s=>typeof s?.name=="string"&&s.name.trim()&&Number.isSafeInteger(s.price)&&s.price>=0&&s.price<=999999999);return o.length?[{name:n.name,items:o}]:[]}):[]}catch{return[]}}var ne=5,ge=12e4,be=/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i;function j(e){return Array.isArray(e)?e.slice(0,ne).filter(t=>typeof t=="string"&&t.length<=ge&&be.test(t)):[]}async function fe(e){if(e.size>20*1024*1024||!e.type.startsWith("image/"))throw new Error("unsupported-image");let t=URL.createObjectURL(e);try{let n=new Image;n.src=t,await n.decode();let o=document.createElement("canvas"),s=o.getContext("2d");for(let i of[1600,1300,1e3,750]){let a=Math.min(1,i/Math.max(n.width,n.height));o.width=Math.max(1,Math.round(n.width*a)),o.height=Math.max(1,Math.round(n.height*a)),s.fillStyle="#fff",s.fillRect(0,0,o.width,o.height),s.drawImage(n,0,0,o.width,o.height);for(let l of[.85,.7,.55,.4]){let c=o.toDataURL("image/jpeg",l);if(c.length<=ge&&be.test(c))return c}}throw new Error("compressed-image-too-large")}finally{URL.revokeObjectURL(t)}}var q=()=>document.getElementById("menu-categories");function ye(e){return document.getElementById(e).content.firstElementChild.cloneNode(!0)}function he(e,t){let n=ye("menu-dish-template"),o=n.querySelector(".dish-name");return o.value=t?.name||"",n.querySelector(".dish-price").value=t?.price??"",n.querySelector(".delete-dish").onclick=()=>n.remove(),e.append(n),o}function xe(e){let t=ye("menu-category-template"),n=t.querySelector(".category-name"),o=t.querySelector(".menu-dishes");n.value=e?.name||"";let s=t.querySelector("summary");function i(){s.textContent=n.value.trim()||"Жаңа санат"}i(),n.addEventListener("input",i),t.querySelector(".add-dish").onclick=()=>he(o).focus(),t.querySelector(".delete-category").onclick=()=>{if(![...o.querySelectorAll(".dish-price, .dish-name")].some(a=>a.value.trim())){t.remove();return}confirm("Осы санат пен ішіндегі тағамдарды мәзірден алып тастайсыз ба?")&&t.remove()};for(let a of e?.items||[{}])he(o,a);return q().append(t),n}function we(){document.getElementById("add-menu-category").onclick=()=>{let e=xe();e.closest("details").open=!0,e.focus()},q().addEventListener("input",e=>{e.target.matches(".dish-name, .dish-price")&&e.target.value.trim()&&(document.getElementById("blk-menu").checked=!0)})}function ve(e){q().replaceChildren();for(let t of e)xe(t)}function Ee(){for(let e of q().children)e.open=!1}function ke(){let e=[];for(let n of q().children){let o=n.querySelector(".category-name"),s=[];for(let i of n.querySelector(".menu-dishes").children){let a=i.querySelector(".dish-name"),l=i.querySelector(".dish-price");if(!(!a.value.trim()&&!l.value.trim())){if(!a.value.trim())return{input:a,error:"Тағам атауын жазыңыз."};if(!/^\d{1,9}$/.test(l.value.trim()))return{input:l,error:"Бағаны теңгемен, бүтін санмен жазыңыз."};s.push({name:a.value.trim(),price:Number(l.value.trim())})}}if(s.length){if(!o.value.trim())return{input:o,error:"Санат атауын жазыңыз."};e.push({name:o.value.trim(),items:s})}}let t=e.length?JSON.stringify(e):"";return new TextEncoder().encode(t).length>6e4?{error:"Мәзір тым үлкен. Кейбір атауларды қысқартып немесе жолдарды азайтып көріңіз."}:{value:t}}var O={restaurant:{label:"Мейрамхана / Кафе",accent:"#D4AF37"},detailing:{label:"Автожуу / Детейлинг",accent:"#2563EB"},hotel:{label:"Қонақүй",accent:"#8B5A3C"},beauty:{label:"Сұлулық салоны / Барбершоп",accent:"#A43B71"},retail:{label:"Дүкен",accent:"#227553"},fitness:{label:"Фитнес / Спорт орталығы",accent:"#235FAC"},clinic:{label:"Клиника / Стоматология",accent:"#137977"},universal:{label:"Әмбебап / Басқа сала",accent:"#52637E"}};function G(e){e.replaceChildren(...Object.entries(O).map(([t,n])=>new Option(n.label,t)))}var oe={LANG:"smart_nfc_user_lang_v1",THEME:"smart_nfc_user_theme_v1"};function ze(){return window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function Be(){try{let e=localStorage.getItem(oe.THEME);if(e==="light"||e==="dark")return e}catch{}return ze()}function Ie(){try{let e=localStorage.getItem(oe.LANG);if(e==="ru"||e==="kk")return e}catch{}return"kk"}var Qe="smart-nfc-astana",Ce={apiKey:"AIzaSyDXUE7e8mYd9lr0aqq-RAzBalNQNQAEPLc",authDomain:"smart-nfc-astana.firebaseapp.com",projectId:Qe,storageBucket:"smart-nfc-astana.firebasestorage.app",messagingSenderId:"637001751172",appId:"1:637001751172:web:aa655ef80541bf763a00d1",measurementId:"G-10BNRL6WMZ"},U="nfc_universal_active_v3",M={type:"restaurant",theme:"dark",accent:"#D4AF37",logo:"",name:"QAZAQ COFFEE & KITCHEN",subtitle:"Кофехана & Мейрамхана • Астана",gisUrl:"https://2gis.kz/astana",whatsapp:"",bonusText:"2GIS-те 5 жұлдыз қойып, экранды көрсетіңіз — тегін кофе немесе 10% жеңілдік алыңыз!",menuUrl:"",wifiName:"",wifiPass:"",instagramUrl:"https://www.instagram.com/"};function W(){let e=new URLSearchParams(window.location.search);return e.has("id")||e.has("cfg")?null:e.has("owner")?"owner":"admin"}function I(){let e=new URLSearchParams(window.location.search),t=W()==="owner"?e.get("owner"):e.get("id");return t===null?"default":/^[a-z0-9_-]+$/i.test(t)?t.toLowerCase():null}function F(e,t=!1){let n=new URL(window.location.href);return n.search="",n.hash="",n.searchParams.set(t?"owner":"id",e),n.href}var C={showBonus:!0,showRating:!0,showMenu:!0,showWifi:!0,showInstagram:!0,showTikTok:!0,showWhatsapp:!0};var d={config:{...M,blocks:{...C}},lang:Ie(),userTheme:Be(),selectedRating:0,selectedFeedbackTags:new Set,editorRole:null,uploadedDataUrlLogo:""};function z(e){return{...C,...e&&typeof e=="object"?e:{}}}function Ye(e){return typeof e!="number"?{...C}:{showBonus:!!(e&1),showRating:!!(e&2),showMenu:!!(e&4),showWifi:!!(e&8),showInstagram:!!(e&16),showWhatsapp:!!(e&32)}}function Ze(e){return!e||typeof e!="object"?{}:"n"in e||"t"in e?{type:e.t==="d"?"detailing":"restaurant",theme:e.m==="l"?"light":"dark",accent:e.a||M.accent,logo:e.l||"",name:e.n||M.name,subtitle:e.s||"",gisUrl:e.g||M.gisUrl,whatsapp:e.w||"",bonusText:e.b||"",menuUrl:e.u||"",wifiName:e.wn||"",wifiPass:e.wp||"",instagramUrl:e.i||"",blocks:"k"in e?Ye(e.k):{...C}}:{...e,blocks:z(e.blocks)}}function Ke(e){let t=e.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";let n=atob(t),o=new Uint8Array(n.length);for(let s=0;s<n.length;s++)o[s]=n.charCodeAt(s);return Ze(JSON.parse(new TextDecoder().decode(o)))}function Le(e,t){let n=e==="default"?t:{accent:t.accent};try{localStorage.setItem(`${U}_${e}`,JSON.stringify(n))}catch{}}function Te(){let e=I();try{let n=localStorage.getItem(`${U}_${e}`)||(e==="default"?localStorage.getItem(U):null);if(n){let o=JSON.parse(n);d.config=V(o);return}}catch(n){console.warn("localStorage оқу қатесі:",n)}let t=new URLSearchParams(window.location.search).get("cfg");if(t)try{let n=Ke(t);d.config=V(n)}catch(n){console.error("URL cfg декодтау қатесі:",n)}}function V(e){return{...M,...e,blocks:z(e.blocks)}}var g=null;function Se(e,t){return!g||d.editorRole!=="admin"?null:g.collection("businesses").onSnapshot({includeMetadataChanges:!0},n=>{if(n.metadata.fromCache||d.editorRole!=="admin")return;let o=n.docs.map(s=>{let{name:i,subtitle:a,address:l,sitePaused:c}=s.data();return{companyId:s.id,name:i||s.id,subtitle:a,address:l,sitePaused:c===!0}}).sort((s,i)=>s.name.localeCompare(i.name));e(o)},t)}function Re(){if(!window.firebase)return!1;try{return firebase.apps.length||firebase.initializeApp(Ce),g=firebase.firestore(),!0}catch(e){return console.error("Firebase:",e.code),!1}}async function Ae(e,t){if(!g)throw new Error("firebase-unavailable");let n=firebase.auth();await n.setPersistence(firebase.auth.Auth.Persistence.NONE);let{user:o}=await n.signInWithEmailAndPassword(e,t);try{let s=W();if(s==="admin"){if(!(await g.collection("admins").doc(o.uid).get({source:"server"})).exists)throw new Error("admin-required");return"admin"}let i=I();if(s!=="owner"||!i)throw new Error("owner-required");if((await g.collection("businessOwners").doc(i).get({source:"server"})).data()?.uid!==o.uid)throw new Error("owner-required");return"owner"}catch(s){throw await Q(),s}}async function Q(){g&&await firebase.auth().signOut()}async function se(e){let t=await g.collection("businesses").doc(e).get({source:"server"});return t.exists?V(t.data()):null}async function Ue(e){return(await g.collection("businessOwners").doc(e).get({source:"server"})).data()?.uid||""}async function Me(e,t){if(d.editorRole!=="admin")throw new Error("admin-required");let n=g.collection("businessOwners").doc(e);t?await n.set({uid:t}):await n.delete()}async function Fe(e,t){if(d.editorRole!=="admin")throw new Error("admin-required");await g.collection("businesses").doc(e).update({sitePaused:t})}function Ne(e){return g.collection("previousProfiles").doc(e).get({source:"server"})}async function Y(e,t,n=!1,o=0){let s=d.editorRole==="admin"||d.editorRole==="owner"&&!n&&t===I();if(!t||!g||!firebase.auth().currentUser||!s)throw new Error("admin-required");let i=g.collection("businesses").doc(t),a={...e,blocks:z(e.blocks),updatedAt:firebase.firestore.FieldValue.serverTimestamp()};await g.runTransaction(async l=>{let c=await l.get(i);if(n&&c.exists)throw new Error("id-exists");if(!n&&!c.exists)throw new Error("missing-business");if(n)l.set(i,a);else{if((c.data().version||0)!==o)throw new Error("stale");l.set(g.collection("previousProfiles").doc(t),c.data()),l.set(i,{...a,version:o+1},{merge:!0})}}),Le(t,e)}async function De(e){if(!g||!e||d.editorRole!=="admin")throw new Error("admin-required");let t=g.batch();t.delete(g.collection("businesses").doc(e)),t.delete(g.collection("businessOwners").doc(e)),t.delete(g.collection("previousProfiles").doc(e)),await t.commit();try{localStorage.removeItem(`${U}_${e}`)}catch{}}var Pe={kk:{bonusBadge:"Арнайы бонус / Сыйлық",rateTitle:"Қызмет көрсетуді бағалаңыз:",rateSub:"Сіздің пікіріңіз бізге күн сайын жақсаруға көмектеседі",pickStar:"Жұлдызшаны таңдаңыз ↑",yourRatingLow:e=>`Сіздің бағаңыз: ${e} ★ (Пікір жазу үшін басыңыз)`,yourRatingHigh:e=>`Керемет! Сіздің бағаңыз: ${e} ★`,modalRatingLow:e=>`Таңдалған баға: ${e} ★`,modalRatingHigh:e=>`Бағаңыз: ${e} ★`,modalReviewTitle:"Қызметті бағалау",modalReviewSub:"Пікіріңіз біз үшін өте маңызды",lowTitle:"Қызметімізді жақсартуға көмектесіңіз",lowSub:"Хабарламаңыз тікелей Сапа менеджері WhatsApp-ына жіберіледі:",tags:["Қызмет көрсету","Сапа / Дәм","Тазалық","Күту уақыты"],msgPlaceholder:"Ұсынысыңызды немесе ескертуіңізді осында жазыңыз...",waBtn:"WhatsApp арқылы Сапа менеджеріне жіберу",waCardTitle:"Кері байланыс / WhatsApp",waCardDesc:"Сапа менеджеріне хабарласу",waGreeting:(e,t)=>`Сәлеметсіз бе! "${e}" мекемесіне кері байланыс${t?` (${t}★)`:""}:`,waCategory:"Санаты",waDefaultMsg:"Қызмет көрсету бойынша ескертуім бар.",copyReview:"Көшіру",gisBtn:"⭐ 2GIS-те пікір қалдыру",gisWebBtn:"Браузерде ашу",copiedBtn:"Көшірілді! ✓",copiedToast:"Көшірілді! ✓",menuTitleDetailing:"Қызметтер прайс-парағы",menuTitleRestaurant:"Онлайн-мәзір / Прайс",menuDescExt:"Электронды мәзірді ашу ↗",menuDescLocal:"Толық тізім мен бағаларды көру",wifiTitle:"Wi-Fi-ға қосылу",wifiSub:e=>`Тегін интернет • ${e}`,wifiNoPass:"Құпиясөзсіз",wifiQrHint:"Камерамен QR-кодты сканерлеңіз немесе құпиясөзді көшіріңіз",wifiSsidLabel:"Желі атауы (Wi-Fi):",wifiPwdLabel:"Құпиясөз:",wifiCopyBtn:"Құпиясөзді көшіру",igTitle:"Instagram парақшамыз",igDesc:"Жаңалықтар, акциялар және фотолар"},ru:{bonusBadge:"Специальный бонус / Подарок",rateTitle:"Оцените наш сервис:",rateSub:"Ваш отзыв помогает нам становиться лучше каждый день",pickStar:"Выберите оценку ↑",yourRatingLow:e=>`Ваша оценка: ${e} ★ (Нажмите, чтобы написать отзыв)`,yourRatingHigh:e=>`Отлично! Ваша оценка: ${e} ★`,modalRatingLow:e=>`Выбранная оценка: ${e} ★`,modalRatingHigh:e=>`Ваша оценка: ${e} ★`,modalReviewTitle:"Оценка качества",modalReviewSub:"Ваше мнение очень важно для нас",lowTitle:"Помогите нам улучшить сервис",lowSub:"Ваше сообщение напрямую отправится менеджеру по качеству в WhatsApp:",tags:["Обслуживание","Качество / Вкус","Чистота","Время ожидания"],msgPlaceholder:"Напишите здесь ваше пожелание или замечание...",waBtn:"Отправить менеджеру по качеству в WhatsApp",waCardTitle:"Обратная связь / WhatsApp",waCardDesc:"Написать менеджеру по качеству",waGreeting:(e,t)=>`Здравствуйте! Обратная связь по заведению "${e}"${t?` (${t}★)`:""}:`,waCategory:"Категория",waDefaultMsg:"Есть замечание по качеству обслуживания.",copyReview:"Копировать",gisBtn:"⭐ Оставить отзыв в 2GIS",gisWebBtn:"Открыть в браузере",copiedBtn:"Скопировано! ✓",copiedToast:"Скопировано! ✓",menuTitleDetailing:"Прайс-лист услуг",menuTitleRestaurant:"Онлайн-меню / Прайс",menuDescExt:"Открыть электронное меню ↗",menuDescLocal:"Посмотреть полный список и цены",wifiTitle:"Подключиться к Wi-Fi",wifiSub:e=>`Бесплатный интернет • ${e}`,wifiNoPass:"Без пароля",wifiQrHint:"Отсканируйте QR-код камерой или скопируйте пароль",wifiSsidLabel:"Название сети (Wi-Fi):",wifiPwdLabel:"Пароль:",wifiCopyBtn:"Скопировать пароль",igTitle:"Наш Instagram",igDesc:"Новости, акции и фотографии"}};function Je(){return Pe[d.lang]||Pe.kk}function $e(e,t){let n=(e||"#D4AF37").replace("#","");if(n.length!==6)return`rgba(212, 175, 55, ${t})`;let[o,s,i]=[0,2,4].map(a=>parseInt(n.substring(a,a+2),16));return`rgba(${o}, ${s}, ${i}, ${t})`}function Xe(e){let t=(e||"#D4AF37").replace("#","");if(t.length!==6)return"#09090B";let[n,o,s]=[0,2,4].map(i=>parseInt(t.substring(i,i+2),16));return(.299*n+.587*o+.114*s)/255>.6?"#09090B":"#FFFFFF"}function N(e,t){let n=document.documentElement,o=e==="light"?"light":"dark";n.setAttribute("data-theme",o);let s=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#D4AF37";n.style.setProperty("--accent",s),n.style.setProperty("--accent-soft",$e(s,o==="light"?.12:.15)),n.style.setProperty("--accent-border",$e(s,.42)),n.style.setProperty("--accent-contrast",Xe(s));let i=document.getElementById("public-theme-toggle-btn");i&&(i.textContent=o==="light"?"🌙":"☀️")}function L(e){let t=document.getElementById("toast-notification");t.textContent=e,t.classList.remove("hidden"),clearTimeout(window._toastTimer),window._toastTimer=setTimeout(()=>t.classList.add("hidden"),2400)}function H(e,t,n){let o=Je(),s=()=>{L(o.copiedToast),t?.()},i=()=>{let a=document.createElement("textarea");a.value=e,a.style.cssText="position:fixed;opacity:0;",(document.querySelector("dialog[open]")||document.body).appendChild(a),a.select();let c=!1;try{c=document.execCommand("copy")}catch{}finally{a.remove()}c?s():n?.()};if(navigator.clipboard?.writeText)try{navigator.clipboard.writeText(e).then(s,i)}catch{i()}else i()}var h=e=>document.getElementById(e);function _e({edit:e,remove:t,logout:n}){let o=h("admin-dashboard"),s=h("dashboard-clients"),i=h("dashboard-status"),a=h("client-dialog"),l=h("client-form");G(h("new-business-type"));let c=h("client-form-status"),v=l.querySelector('button[type="submit"]'),B=h("client-cancel"),A,S=[],r=!1,u=h("client-search");u.oninput=k;function p(y,f){let b=document.createElement("button");return b.type="button",b.textContent=y,b.onclick=f,b}function k(){i.textContent=S.length?"":"Клиенттер әлі қосылмаған.";let y=u.value.trim().toLocaleLowerCase();s.replaceChildren();for(let[f,{companyId:b,name:E,address:x,subtitle:P,sitePaused:$}]of S.entries()){let ae=String(f+1).padStart(3,"0");if(![ae,E,x,P,b].join(" ").toLocaleLowerCase().includes(y))continue;let _=document.createElement("article");_.className="client-card";let re=document.createElement("h2");re.textContent=`${ae} · ${E}`;let le=document.createElement("p");le.textContent=[x||P,$&&"Сайт тоқтатылған"].filter(Boolean).join(" · "),_.append(re,le);let de=document.createElement("details"),ce=document.createElement("summary");ce.textContent="Толық ID";let ue=document.createElement("p");ue.textContent=b,de.append(ce,ue,p("ID көшіру",()=>H(b))),_.append(de);let J=document.createElement("div");J.className="cabinet-actions",J.append(p("Ашу",()=>e(b)),p("NFC сілтемесі",()=>H(F(b))),p($?"Сайтты қайта қосу":"Сайтты уақытша тоқтату",async()=>{if(!(r||!confirm(`${E} · ${b}
${$?"Қонақтарға сайтты қайта ашасыз ба?":"Қонақтар үшін сайтты уақытша тоқтатасыз ба?"}`))){r=!0;try{await Fe(b,!$),i.textContent=$?"Сайт қайта қосылды.":"Сайт уақытша тоқтатылды."}catch{i.textContent="Сайт күйін өзгерту мүмкін болмады. Байланыс пен рұқсатты тексеріңіз."}finally{r=!1}}}),p("Өшіру",async()=>{let X=await t({companyId:b,name:E});X&&(i.textContent=X)})),_.append(J),s.append(_)}}return l.onsubmit=async y=>{if(y.preventDefault(),v.disabled)return;let f=Object.fromEntries(new FormData(l)),b=f.name.trim();if(!b){c.textContent="Мекеме атауын жазыңыз.";return}let E=crypto.randomUUID().replaceAll("-",""),x=f.gisUrl.trim(),P=f.whatsapp.trim();v.disabled=!0,B.disabled=!0,c.textContent="Сақталып жатыр…";try{await Y({name:b,gisUrl:x,whatsapp:P,subtitle:f.subtitle.trim(),type:f.type,theme:"dark",accent:O[f.type].accent,logo:"",bonusText:"",menuUrl:"",wifiName:"",wifiPass:"",instagramUrl:"",blocks:{...C,showBonus:!1,showRating:!!x,showMenu:!1,showWifi:!1,showInstagram:!1,showWhatsapp:!!P}},E,!0),a.close(),await e(E,!0)}catch{c.textContent="Мекемені сақтау мүмкін болмады."}finally{v.disabled=!1,B.disabled=!1}},a.addEventListener("cancel",y=>{v.disabled&&y.preventDefault()}),h("create-client").onclick=()=>{l.reset(),c.textContent="",a.showModal()},B.onclick=()=>a.close(),h("dashboard-logout").onclick=n,{show(){o.hidden=!1,i.textContent="Клиенттер жүктеліп жатыр…",A=Se(y=>{S=y,k()},()=>{i.textContent="Клиенттер тізімі жүктелмеді."})},hide(){S=[],A?.(),A=null,s.replaceChildren(),o.hidden=!0}}}function qe(){let e=h("owner-password-dialog"),t=h("owner-password-form"),n=h("owner-password-status"),o=t.querySelector('button[type="submit"]'),s=h("owner-password-cancel");h("owner-password-open").onclick=()=>e.showModal(),s.onclick=()=>e.close(),e.addEventListener("cancel",i=>{o.disabled&&i.preventDefault()}),e.addEventListener("close",()=>{t.reset(),n.textContent=""}),t.onsubmit=async i=>{if(i.preventDefault(),o.disabled)return;let{currentPassword:a,newPassword:l,repeatPassword:c}=Object.fromEntries(new FormData(t));if(l!==c){n.textContent="Жаңа құпиясөздер сәйкес келмейді.";return}o.disabled=!0,s.disabled=!0;try{let v=firebase.auth().currentUser;if(!v?.email)throw new Error("session-required");let B=firebase.auth.EmailAuthProvider.credential(v.email,a);await v.reauthenticateWithCredential(B),await v.updatePassword(l),e.close(),L("Құпиясөз өзгертілді.")}catch(v){n.textContent=["auth/wrong-password","auth/invalid-credential"].includes(v.code)?"Қазіргі құпиясөзді тексеріңіз.":"Құпиясөзді өзгерту мүмкін болмады."}finally{o.disabled=!1,s.disabled=!1}}}var T,ie=0,w,D=0,m=!1,R=[];function K(){let e=document.getElementById("menu-upload-list");e.replaceChildren(),R.forEach((t,n)=>{let o=document.createElement("li");o.className="flex items-center gap-3 text-xs";let s=document.createElement("img");s.src=t,s.alt=`Мәзірдің ${n+1}-беті`,s.className="w-16 h-16 object-contain rounded-lg";let i=document.createElement("button");i.type="button",i.textContent=`${n+1}-суретті өшіру`,i.onclick=()=>{m||(R.splice(n,1),K())},o.append(s,i),e.append(o)})}function et(e,t){let n=new FileReader;n.onload=o=>{let s=new Image;s.onload=()=>{let i=document.createElement("canvas");i.width=i.height=140;let a=Math.min(s.width,s.height);i.getContext("2d").drawImage(s,(s.width-a)/2,(s.height-a)/2,a,a,0,0,140,140),t(i.toDataURL("image/jpeg",.82))},s.src=o.target.result},n.readAsDataURL(e)}function tt(){return{showBonus:!!document.getElementById("blk-bonus")?.checked,showRating:!!document.getElementById("blk-rating")?.checked,showMenu:!!document.getElementById("blk-menu")?.checked,showWifi:!!document.getElementById("blk-wifi")?.checked,showInstagram:!!document.getElementById("blk-instagram")?.checked,showTikTok:document.getElementById("blk-tiktok").checked,showWhatsapp:!!document.getElementById("blk-whatsapp")?.checked}}function nt(e){let t={...C,...e||{}};document.getElementById("blk-bonus")&&(document.getElementById("blk-bonus").checked=t.showBonus),document.getElementById("blk-rating")&&(document.getElementById("blk-rating").checked=t.showRating),document.getElementById("blk-menu")&&(document.getElementById("blk-menu").checked=t.showMenu),document.getElementById("blk-wifi")&&(document.getElementById("blk-wifi").checked=t.showWifi),document.getElementById("blk-instagram")&&(document.getElementById("blk-instagram").checked=t.showInstagram),document.getElementById("blk-tiktok").checked=t.showTikTok,document.getElementById("blk-whatsapp")&&(document.getElementById("blk-whatsapp").checked=t.showWhatsapp)}function ot(){let e=document.getElementById("inp-logo-url").value.trim();return{type:document.getElementById("inp-business-type").value||"universal",theme:w.theme||"dark",accent:document.getElementById("inp-accent-picker").value||"#D4AF37",logo:e||d.uploadedDataUrlLogo,name:document.getElementById("inp-name").value.trim()||"МЕКЕМЕ АТАУЫ",subtitle:document.getElementById("inp-subtitle").value.trim(),gisUrl:document.getElementById("inp-gis").value.trim()||"https://2gis.kz",whatsapp:document.getElementById("inp-wa").value.trim(),bonusText:document.getElementById("inp-bonus").value.trim(),menuUrl:document.getElementById("inp-menu-url").value.trim(),menuText:document.getElementById("inp-menu-text").value.trim(),menuImages:R,wifiName:document.getElementById("inp-wifi-name").value.trim(),wifiPass:document.getElementById("inp-wifi-pass").value.trim(),instagramUrl:document.getElementById("inp-ig").value.trim(),tiktokUrl:document.getElementById("inp-tiktok").value.trim(),address:document.getElementById("inp-address").value.trim(),businessHours:document.getElementById("inp-hours").value.trim(),infoNote:document.getElementById("inp-info-note").value.trim(),blocks:tt()}}function Z(e){document.getElementById("inp-business-type").value=Object.hasOwn(O,e.type)?e.type:"universal";let t=e.theme==="light";document.getElementById("theme-light-btn").className=t?"px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition":"px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65",document.getElementById("theme-dark-btn").className=t?"px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65":"px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition",document.getElementById("inp-accent-picker").value=e.accent||"#D4AF37",document.querySelectorAll("#accent-swatches button").forEach(n=>{let o=n.dataset.color.toLowerCase()===(e.accent||"").toLowerCase();n.style.borderColor=o?"var(--text-primary)":"transparent",n.style.transform=o?"scale(1.12)":"scale(1)"})}function Oe(e,t=!0){t&&(ve(te(e.menuCatalog)),document.getElementById("legacy-menu-text").open=!1,document.getElementById("menu-editor-status").textContent=""),d.uploadedDataUrlLogo=e.logo?.startsWith("data:")?e.logo:"",document.getElementById("inp-logo-url").value=e.logo&&!e.logo.startsWith("data:")?e.logo:"",document.getElementById("inp-name").value=e.name||"",document.getElementById("inp-subtitle").value=e.subtitle||"",document.getElementById("inp-gis").value=e.gisUrl||"",document.getElementById("inp-wa").value=e.whatsapp||"",document.getElementById("inp-bonus").value=e.bonusText||"",document.getElementById("inp-menu-url").value=e.menuUrl||"",document.getElementById("inp-menu-text").value=e.menuText||"",document.getElementById("inp-wifi-name").value=e.wifiName||"",document.getElementById("inp-wifi-pass").value=e.wifiPass||"",document.getElementById("inp-ig").value=e.instagramUrl||"",document.getElementById("inp-tiktok").value=e.tiktokUrl||"",document.getElementById("inp-address").value=e.address||"",document.getElementById("inp-hours").value=e.businessHours||"",document.getElementById("inp-info-note").value=e.infoNote||"",w={...e},nt(e.blocks),Z(e)}function st(e){let t=F(e);document.getElementById("generated-url-output").value=t;let n=new TextEncoder().encode(t).length;document.getElementById("nfc-bytes-badge").textContent=`${n} байт (NTAG213: max 144 / NTAG215: max 504)`;let o=document.getElementById("generated-link-box");o.classList.remove("hidden"),o.scrollIntoView({block:"nearest"})}async function it({companyId:e,name:t}){if(m||d.editorRole!=="admin"||!window.confirm(`«${t}» мекемесін (ID: ${e}) өшіру керек пе? Оның NFC сілтемесі енді ашылмайды.`))return;let n=document.getElementById("publish-status");m=!0,n.textContent="Мекеме өшіріліп жатыр…";try{return await De(e),T===e&&(T=null),n.textContent="Мекеме өшірілді.",n.textContent}catch(o){return n.textContent=o.code==="permission-denied"?"Өшіруге рұқсат жоқ. Firestore ережелерін жаңартыңыз.":"Мекемені өшіру мүмкін болмады.",n.textContent}finally{m=!1}}function We(e,t){let n=++D;for(let l of document.querySelectorAll(".setting"))l.open=!1;T=e,ie=t.version||0,document.getElementById("editor-subtitle").textContent=t.name||e,R=j(t.menuImages),document.getElementById("inp-menu-images").value="",document.getElementById("menu-upload-status").textContent="",K(),Oe(t),document.getElementById("inp-logo-file").value="",document.getElementById("editing-business-id").textContent=`Мекеме ID: ${e||"—"}`,document.getElementById("publish-status").textContent="",document.getElementById("generated-link-box").classList.add("hidden");let o=document.getElementById("owner-binding"),s=document.getElementById("owner-uid"),i=document.getElementById("owner-status"),a=d.editorRole==="admin";o.classList.toggle("hidden",!a),o.disabled=!0,s.value="",i.textContent="",a&&(i.textContent="Рұқсат жүктеліп жатыр…",Ue(e).then(l=>{n===D&&(s.value=l,o.disabled=!1,i.textContent="")}).catch(()=>{n===D&&(i.textContent="Рұқсатты жүктеу мүмкін болмады.")}))}async function at(e,t=!1){if(m||d.editorRole!=="admin")return;let n=document.getElementById("publish-status");m=!0,n.textContent="Мекеме жүктеліп жатыр…";try{let o=await se(e);if(!o)throw new Error("missing-business");return We(e,o),He(),document.querySelector(".settings-list").scrollTop=0,t&&(document.getElementById("setting-security").open=!0,document.getElementById("owner-binding").scrollIntoView({block:"center"})),!0}catch{n.textContent="Мекемені жүктеу мүмкін болмады."}finally{m=!1}}function He(){let e=d.editorRole==="admin";document.getElementById("editor-title").textContent=e?"Мекеме баптаулары":"Мекеме иесінің кабинеті",document.getElementById("apply-and-generate-btn").textContent=e?"Сақтау және NFC сілтемесін көрсету":"Өзгерістерді сақтау",document.getElementById("owner-password-open").classList.toggle("hidden",e),document.getElementById("previous-profile").classList.toggle("hidden",!e),document.querySelector('[data-close="generator-modal"]').classList.toggle("hidden",!e),document.getElementById("generator-modal").classList.remove("hidden")}async function rt(){let e=I(),t=e?await se(e):null;if(!t)throw new Error("missing-business");We(e,t),He()}function je(e){let t=W();if(!t)return;let n=document.getElementById("pin-security-modal"),o=t==="owner"?I():null,s=document.getElementById("close-owner-login");o&&s&&(s.classList.remove("hidden"),s.onclick=()=>{m||window.location.replace(F(o))});let i=_e({edit:async(r,u)=>{await at(r,u)||L("Мекемені жүктеу мүмкін болмады.")},remove:it,logout:()=>document.getElementById("lock-admin-btn").click()});qe(),we();let a=document.getElementById("inp-business-type");G(a),document.getElementById("previous-profile").onclick=async()=>{if(m||d.editorRole!=="admin"||!T||!confirm("Алдыңғы нұсқаны ашасыз ба? Сақталмаған өзгерістер ауыстырылады."))return;m=!0;let r=document.getElementById("publish-status");try{let u=await Ne(T);if(!u.exists){r.textContent="Алдыңғы нұсқа әлі жоқ.";return}let p=u.data();Oe(p),R=j(p.menuImages),K(),r.textContent="Алдыңғы нұсқа ашылды. Тексеріп, сақтаңыз."}catch{r.textContent="Нұсқа жүктелмеді. Қайталап көріңіз."}finally{m=!1}},document.getElementById("login-title").textContent=t==="admin"?"Бас әкімшіге кіру":"Мекеме иесінің кабинетіне кіру",n.classList.remove("hidden"),document.getElementById("pin-verify-form").addEventListener("submit",async r=>{r.preventDefault();let u=r.currentTarget.querySelector('[type="submit"]'),p=document.getElementById("pin-code-input"),k=document.getElementById("pin-error-msg");if(!m){m=!0,u.disabled=!0,k.classList.add("hidden");try{if(!await e)throw new Error("firebase-unavailable");d.editorRole=await Ae(document.getElementById("admin-email").value.trim(),p.value),t==="admin"?i.show():await rt(),document.getElementById("pin-security-modal").classList.add("hidden")}catch(y){d.editorRole&&await Q().catch(()=>{}),d.editorRole=null,console.error("Firebase Auth:",y.code||y.message),k.classList.remove("hidden")}finally{p.value="",u.disabled=!1,m=!1}}}),document.getElementById("lock-admin-btn").addEventListener("click",async()=>{if(!m){m=!0;try{if(await Q(),i.hide(),++D,d.editorRole=null,document.getElementById("admin-email").value="",document.getElementById("generator-modal").classList.add("hidden"),o){window.location.replace(F(o));return}n.classList.remove("hidden")}catch{L("Аккаунттан шығу сәтсіз аяқталды.")}finally{m=!1}}}),document.getElementById("save-owner-btn").addEventListener("click",async()=>{if(m||!T||d.editorRole!=="admin")return;let r=document.getElementById("owner-binding"),u=document.getElementById("owner-status"),p=document.getElementById("owner-uid").value.trim();m=!0,r.disabled=!0,u.textContent="Рұқсат сақталып жатыр…";try{await Me(T,p),u.textContent=p?"Иесінің рұқсаты сақталды.":"Иесінің рұқсаты алынды."}catch{u.textContent="Рұқсатты сақтау мүмкін болмады."}finally{r.disabled=!1,m=!1}}),a.addEventListener("change",()=>{w.type=a.value}),["dark","light"].forEach(r=>{document.getElementById(`theme-${r}-btn`).addEventListener("click",()=>{w.theme=r,N(r,w.accent),Z(w)})}),document.querySelectorAll("#accent-swatches button").forEach(r=>{r.addEventListener("click",()=>{w.accent=r.dataset.color,N(w.theme,w.accent),Z(w)})}),document.getElementById("inp-accent-picker").addEventListener("input",r=>{w.accent=r.target.value,N(w.theme,w.accent),Z(w)}),document.getElementById("inp-logo-file").addEventListener("change",r=>{if(!r.target.files[0])return;let u=D;et(r.target.files[0],p=>{u===D&&(d.uploadedDataUrlLogo=p,document.getElementById("inp-logo-url").value="",L("Логотип жүктелді ✓"))})}),document.getElementById("clear-logo-btn").addEventListener("click",()=>{d.uploadedDataUrlLogo="",document.getElementById("inp-logo-url").value="",document.getElementById("inp-logo-file").value="",L("Логотип өшірілді")});let l=document.getElementById("inp-menu-images");l.addEventListener("change",async()=>{let r=Array.from(l.files);if(l.value="",m||!r.length)return;let u=document.getElementById("menu-upload-status");if(r.length+R.length>ne){u.textContent="Барлығы 5 суретке дейін қосуға болады.";return}m=!0,l.disabled=!0,u.textContent="Суреттер өңделіп жатыр…";try{let p=await Promise.all(r.map(fe));R.push(...p),document.getElementById("blk-menu").checked=!0,K(),u.textContent="Суреттер қосылды. Өзгерістерді сақтаңыз."}catch{u.textContent="Сурет ашылмады. 20 МБ-тан кіші JPG, PNG немесе WebP файлын қолданыңыз."}finally{l.disabled=!1,m=!1}});for(let r of["inp-menu-text","inp-menu-url"])document.getElementById(r).addEventListener("input",u=>{u.target.value.trim()&&(document.getElementById("blk-menu").checked=!0)});let c=document.getElementById("inp-tiktok");c.addEventListener("input",()=>c.setCustomValidity(""));let v=document.getElementById("lock-admin-btn"),B=document.getElementById("apply-and-generate-btn"),A=document.getElementById("save-menu-categories");async function S(r){if(m||!d.editorRole)return;let u=c.value.trim();if(c.setCustomValidity(u&&!ee(u)?"https:// арқылы басталатын TikTok сілтемесін енгізіңіз.":""),!c.validity.valid){document.getElementById("setting-contact").open=!0,c.reportValidity();return}let p=ke(),k=document.getElementById("menu-editor-status");if(k.textContent=p.error||"",p.error){document.getElementById("setting-menu").open=!0,p.input?(p.input.closest("details").open=!0,p.input.focus()):k.scrollIntoView({block:"nearest"});return}let y={...ot(),menuCatalog:p.value},f=r?k:document.getElementById("publish-status"),b=T;if(!b){f.textContent="Профиль жүктелмеді. NFC сілтемесін қайта ашыңыз немесе жаңа мекеме жасаңыз.";return}if(!navigator.onLine){f.textContent="Интернет жоқ. Өзгерістер сақталмады. Байланыс қосылғанда қайта басыңыз.";return}m=!0;let E=[B,A,v];E.forEach(x=>{x.disabled=!0}),document.getElementById("generated-link-box").classList.add("hidden"),f.textContent="Firestore-ға сақталып жатыр…";try{await Y(y,b,!1,ie),ie++,Ee(),d.editorRole==="admin"&&st(b),f.textContent="Өзгерістер сақталды."}catch(x){console.error("Firestore сақтау қатесі:",x.code||x.message),f.textContent=x.message==="stale"?"Деректер басқа терезеде өзгерді. Мәтінді көшіріп, кабинетті қайта ашыңыз.":x.code==="permission-denied"?"Жазуға рұқсат берілмеді. Аккаунттың осы мекемеге рұқсатын тексеріңіз.":"Сақтау сәтсіз аяқталды. Байланысты тексеріп, қайталаңыз."}finally{E.forEach(x=>{x.disabled=!1}),m=!1}}B.addEventListener("click",()=>S(!1)),A.addEventListener("click",()=>S(!0)),document.getElementById("copy-nfc-url-btn").addEventListener("click",function(){H(document.getElementById("generated-url-output").value,()=>{this.textContent="Сілтеме көшірілді! ✓",setTimeout(()=>{this.textContent="🔗 NFC сілтемені көшіру"},2200)})})}function lt(e){return new Promise((t,n)=>{let o=document.createElement("script");o.async=!1,o.src=`https://www.gstatic.com/firebasejs/10.12.2/firebase-${e}-compat.js`,o.onload=t,o.onerror=n,document.head.appendChild(o)})}function on(e){let t=Promise.all(["app","auth","firestore"].map(lt)).then(Re).catch(()=>!1);document.getElementById("cloud-status").insertAdjacentHTML("afterend",me),Te(),N(d.userTheme,d.config.accent),je(t);let n=document.getElementById("generator-modal"),o=n.querySelectorAll(".setting");for(let s of o)s.addEventListener("toggle",()=>{if(s.open){for(let i of o)i!==s&&(i.open=!1);s.contains(document.activeElement)&&document.activeElement.tagName!=="SUMMARY"||s.querySelector("summary").scrollIntoView({block:"start"})}});n.addEventListener("click",s=>{e==="admin"&&s.target===n&&n.classList.add("hidden")}),n.querySelector('[data-close="generator-modal"]').onclick=()=>{n.classList.add("hidden"),document.body.style.overflow=""},t.then(s=>{if(s)return;let i=document.getElementById("pin-error-msg");i.textContent="Кіру бетін жүктеу мүмкін болмады. Бетті жаңартып көріңіз.",i.classList.remove("hidden")})}export{on as mount};
