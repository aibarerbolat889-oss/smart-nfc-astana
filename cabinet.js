function initPasswordVisibility(translate) {
    const field = document.getElementById("pin-code-input");
    const button = document.getElementById("password-visibility");
    const setVisible = visible => {
        field.type = visible ? "text" : "password";
        button.setAttribute("aria-pressed", String(visible));
        button.setAttribute("aria-label", translate(visible ? "Құпиясөзді жасыру" : "Құпиясөзді көрсету"));
    };
    button.addEventListener("click", () => setVisible(field.type === "password"));
    document.getElementById("pin-verify-form").addEventListener("submit", () => setVisible(false), true);
    setVisible(false);
}
var ne={LANG:"smart_nfc_user_lang_v1",THEME:"smart_nfc_user_theme_v1"};function rt(){return window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function Ie(){try{let e=localStorage.getItem(ne.THEME);if(e==="light"||e==="dark")return e}catch{}return rt()}function Be(){try{let e=localStorage.getItem(ne.LANG);if(e==="ru"||e==="kk")return e}catch{}return"kk"}var lt="smart-nfc-astana",Ce={apiKey:"AIzaSyDXUE7e8mYd9lr0aqq-RAzBalNQNQAEPLc",authDomain:"smart-nfc-astana.firebaseapp.com",projectId:lt,storageBucket:"smart-nfc-astana.firebasestorage.app",messagingSenderId:"637001751172",appId:"1:637001751172:web:aa655ef80541bf763a00d1",measurementId:"G-10BNRL6WMZ"},V="nfc_universal_active_v3",z={type:"restaurant",theme:"dark",accent:"#D4AF37",logo:"",name:"QAZAQ COFFEE & KITCHEN",subtitle:"Кофехана & Мейрамхана • Астана",gisUrl:"https://2gis.kz/astana",whatsapp:"",bonusText:"2GIS-те 5 жұлдыз қойып, экранды көрсетіңіз — тегін кофе немесе 10% жеңілдік алыңыз!",menuUrl:"",wifiName:"",wifiPass:"",instagramUrl:"https://www.instagram.com/"};function Z(){let e=new URLSearchParams(window.location.search);return e.has("id")||e.has("cfg")?null:e.has("owner")?"owner":"admin"}function P(){let e=new URLSearchParams(window.location.search),t=Z()==="owner"?e.get("owner"):e.get("id");return t===null?"default":/^[a-z0-9_-]+$/i.test(t)?t.toLowerCase():null}function Q(e,t=!1){let n=new URL(window.location.href);return n.search="",n.hash="",n.searchParams.set(t?"owner":"id",e),n.href}var $={showBonus:!0,showRating:!0,showMenu:!0,showWifi:!0,showInstagram:!0,showTikTok:!0,showWhatsapp:!0};function Se(e){c.lang=e==="ru"?"ru":"kk";try{localStorage.setItem(ne.LANG,c.lang)}catch{}}var c={config:{...z,blocks:{...$}},lang:Be(),userTheme:Ie(),selectedRating:0,selectedFeedbackTags:new Set,editorRole:null,uploadedDataUrlLogo:""};function se(e){return{...$,...e&&typeof e=="object"?e:{}}}function dt(e){return typeof e!="number"?{...$}:{showBonus:!!(e&1),showRating:!!(e&2),showMenu:!!(e&4),showWifi:!!(e&8),showInstagram:!!(e&16),showWhatsapp:!!(e&32)}}function ct(e){return!e||typeof e!="object"?{}:"n"in e||"t"in e?{type:e.t==="d"?"detailing":"restaurant",theme:e.m==="l"?"light":"dark",accent:e.a||z.accent,logo:e.l||"",name:e.n||z.name,subtitle:e.s||"",gisUrl:e.g||z.gisUrl,whatsapp:e.w||"",bonusText:e.b||"",menuUrl:e.u||"",wifiName:e.wn||"",wifiPass:e.wp||"",instagramUrl:e.i||"",blocks:"k"in e?dt(e.k):{...$}}:{...e,blocks:se(e.blocks)}}function ut(e){let t=e.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";let n=atob(t),o=new Uint8Array(n.length);for(let s=0;s<n.length;s++)o[s]=n.charCodeAt(s);return ct(JSON.parse(new TextDecoder().decode(o)))}function Te(e,t){let n=e==="default"?t:{accent:t.accent};try{localStorage.setItem(`${V}_${e}`,JSON.stringify(n))}catch{}}function Le(){let e=P();try{let n=localStorage.getItem(`${V}_${e}`)||(e==="default"?localStorage.getItem(V):null);if(n){let o=JSON.parse(n);c.config=oe(o);return}}catch(n){console.warn("localStorage оқу қатесі:",n)}let t=new URLSearchParams(window.location.search).get("cfg");if(t)try{let n=ut(t);c.config=oe(n)}catch(n){console.error("URL cfg декодтау қатесі:",n)}}function oe(e){return{...z,...e,blocks:se(e.blocks)}}var ie={Клиенттер:"Клиенты",Шығу:"Выйти","Жаңа клиент қосу":"Добавить клиента","Мекемені іздеу":"Поиск заведения","Мекеме атауы":"Название заведения","Мекеме түрі":"Тип заведения","Санаты / қаласы":"Категория / город","2GIS сілтемесі":"Ссылка на 2GIS","Бас тарту":"Отмена",Сақтау:"Сохранить","Құпиясөзді өзгерту":"Сменить пароль","Қазіргі құпиясөз":"Текущий пароль","Жаңа құпиясөз":"Новый пароль","Жаңа құпиясөзді қайталау":"Повторите новый пароль","Жеке кабинетке кіру":"Вход в кабинет","Email, құпиясөз және осы мекемеге кіру рұқсатын тексеріңіз.":"Проверьте почту, пароль и права доступа к этому заведению.",Ашу:"Открыть","Бизнес баптаулары":"Настройки бизнеса","Әмбебап стиль, логотип және NFC сілтеме":"Стиль, логотип и ссылка NFC","🔒 Шығу":"🔒 Выйти","Мекеме туралы":"О заведении","Атауы, санаты, мекенжайы":"Название, категория, адрес","Мекеме атауы *":"Название заведения *","Санаты / Қаласы":"Категория / город","Мекеме туралы қосымша ақпарат":"Дополнительная информация","Тек толтырылған жолдар қонақ бетінде көрінеді.":"Гости увидят только заполненные поля.",Мекенжай:"Адрес","Жұмыс уақыты":"Часы работы","Қосымша мәтін":"Дополнительный текст","Дизайн және логотип":"Дизайн и логотип","Тақырып, түс және сурет":"Тема, цвет и изображение","🎨 Дизайн және бренд түсі":"🎨 Тема и цвет бренда","🌙 Қараңғы":"🌙 Тёмная","☀️ Ашық":"☀️ Светлая","Басқа:":"Другой","🖼️ Компания логотипі":"🖼️ Логотип компании","Өшіру (Монограмма)":"Заменить инициалами","📁 Құрылғыдан сурет жүктеу":"📁 Загрузить с устройства","2GIS және бонус":"2GIS и бонус","Сілтеме және сыйлық мәтіні":"Ссылка и описание подарка","2GIS сілтемесі *":"Ссылка на 2GIS *","Сыйлық / Бонус баннері":"Подарок / Бонус","Мәзір және баға":"Меню и цены","Санаттар, бағалар, суреттер":"Категории, цены, фото","Мәзір / Прайс":"Меню / Цены","+ Санат қосу":"+ Категория","Тізімді сақтау":"Сохранить список","Санат атауы":"Название категории","+ Тағам қосу":"+ Добавить блюдо","Санатты алып тастау":"Удалить категорию","Тағам атауы":"Название блюда",Бағасы:"Цена","Мәзірді мәтінмен жазу":"Меню текстом","Мәзір сілтемесі":"Ссылка на меню","Мәзір суреттері (5-ке дейін)":"Фото меню (до 5)","Байланыс және желілер":"Контакты и соцсети","WhatsApp нөмірі (77...) *":"Номер WhatsApp (77...) *","Instagram сілтемесі":"Ссылка на Instagram","TikTok сілтемесі":"Ссылка на TikTok","Желі атауы мен құпиясөзі":"Название сети и пароль","Wi-Fi атауы":"Название сети Wi-Fi","Wi-Fi құпиясөзі":"Пароль Wi-Fi","Басты бет блоктары":"Блоки главной страницы","Блоктарды қосу немесе өшіру":"Показать или скрыть блоки","🎁 Бонус баннері":"🎁 Баннер бонуса","⭐ 2GIS / Бағалау":"⭐ 2GIS / Оценка","📋 Мәзір / Прайс":"📋 Меню / Цены",Қауіпсіздік:"Безопасность","Мекеме ID және кіру баптаулары":"ID заведения и доступ","Мекеме иесінің Firebase UID мәні":"Firebase UID владельца","Рұқсатты алып тастау үшін өрісті бос қалдырып, сақтаңыз.":"Чтобы отозвать доступ, очистите поле и сохраните.","Иесінің рұқсатын сақтау":"Сохранить доступ владельца","Алдыңғы нұсқаны жүктеу":"Загрузить предыдущую версию","🔗 Дайын NFC-сілтеме:":"🔗 Ссылка NFC","0 байт":"0 байт","🔗 NFC сілтемені көшіру":"🔗 Копировать ссылку NFC","Сақтау және NFC сілтемесін жасау":"Сохранить и создать ссылку NFC","Атауы, мекенжайы немесе ID":"Название, адрес или ID","Қонақ бетіне қайту":"Вернуться на страницу гостя",Құпиясөз:"Пароль","Құпиясөзді жасыру":"Скрыть пароль","Құпиясөзді көрсету":"Показать пароль","Логотип суретінің URL сілтемесі (https://...)":"Ссылка на логотип (https://...)","Мысалы, Сусындар":"Например, напитки","Жолды алып тастау":"Удалить строку","Мысалы: Латте — 1 500 ₸":"Например, латте — 1 500 ₸","МЕКЕМЕ АТАУЫ":"НАЗВАНИЕ ЗАВЕДЕНИЯ","Мекеме өшіріліп жатыр…":"Удаляем заведение…","Мекеме өшірілді.":"Заведение удалено.","Өшіруге рұқсат жоқ. Firestore ережелерін жаңартыңыз.":"Нет прав на удаление. Обновите правила Firestore.","Мекемені өшіру мүмкін болмады.":"Не удалось удалить заведение.","Рұқсат жүктеліп жатыр…":"Загружаем права доступа…","Рұқсатты жүктеу мүмкін болмады.":"Не удалось загрузить права доступа.","Мекеме жүктеліп жатыр…":"Загружаем заведение…","Мекемені жүктеу мүмкін болмады.":"Не удалось загрузить заведение.","Мекеме баптаулары":"Настройки заведения","Мекеме иесінің кабинеті":"Кабинет владельца","Сақтау және NFC сілтемесін көрсету":"Сохранить и показать ссылку NFC","Өзгерістерді сақтау":"Сохранить изменения","Алдыңғы нұсқаны ашасыз ба? Сақталмаған өзгерістер ауыстырылады.":"Открыть предыдущую версию? Несохранённые изменения будут заменены.","Алдыңғы нұсқа әлі жоқ.":"Предыдущей версии пока нет.","Алдыңғы нұсқа ашылды. Тексеріп, сақтаңыз.":"Предыдущая версия открыта. Проверьте её и сохраните.","Нұсқа жүктелмеді. Қайталап көріңіз.":"Не удалось загрузить версию. Попробуйте ещё раз.","Бас әкімшіге кіру":"Вход для администратора","Мекеме иесінің кабинетіне кіру":"Вход для владельца","Аккаунттан шығу сәтсіз аяқталды.":"Не удалось выйти из аккаунта.","Рұқсат сақталып жатыр…":"Сохраняем права доступа…","Иесінің рұқсаты сақталды.":"Доступ владельца сохранён.","Иесінің рұқсаты алынды.":"Доступ владельца отозван.","Рұқсатты сақтау мүмкін болмады.":"Не удалось сохранить права доступа.","Логотип жүктелді ✓":"Логотип загружен ✓","Логотип өшірілді":"Логотип удалён","Барлығы 5 суретке дейін қосуға болады.":"Можно добавить до 5 изображений.","Суреттер өңделіп жатыр…":"Обрабатываем изображения…","Суреттер қосылды. Өзгерістерді сақтаңыз.":"Изображения добавлены. Сохраните изменения.","Сурет ашылмады. 20 МБ-тан кіші JPG, PNG немесе WebP файлын қолданыңыз.":"Не удалось открыть фото. Выберите JPG, PNG или WebP до 20 МБ.","https:// арқылы басталатын TikTok сілтемесін енгізіңіз.":"Введите ссылку TikTok, начинающуюся с https://","Профиль жүктелмеді. NFC сілтемесін қайта ашыңыз немесе жаңа мекеме жасаңыз.":"Профиль не загружен. Откройте ссылку NFC заново или создайте заведение.","Интернет жоқ. Өзгерістер сақталмады. Байланыс қосылғанда қайта басыңыз.":"Нет интернета. Изменения не сохранены. Повторите после подключения.","Firestore-ға сақталып жатыр…":"Сохраняем в Firestore…","Өзгерістер сақталды.":"Изменения сохранены.","Firestore сақтау қатесі:":"Ошибка записи в Firestore","Деректер басқа терезеде өзгерді. Мәтінді көшіріп, кабинетті қайта ашыңыз.":"Данные изменены в другом окне. Скопируйте текст и откройте кабинет заново.","Жазуға рұқсат берілмеді. Аккаунттың осы мекемеге рұқсатын тексеріңіз.":"Нет прав на запись. Проверьте доступ аккаунта к заведению.","Сақтау сәтсіз аяқталды. Байланысты тексеріп, қайталаңыз.":"Не удалось сохранить. Проверьте подключение и повторите.","Сілтеме көшірілді! ✓":"Ссылка скопирована! ✓","Клиенттер әлі қосылмаған.":"Клиентов пока нет.","Сайт тоқтатылған":"Сайт приостановлен","Толық ID":"Полный ID","ID көшіру":"Копировать ID","NFC сілтемесі":"Ссылка NFC","Сайтты қайта қосу":"Возобновить работу сайта","Сайтты уақытша тоқтату":"Приостановить сайт","Қонақтарға сайтты қайта ашасыз ба?":"Снова открыть сайт для гостей?","Қонақтар үшін сайтты уақытша тоқтатасыз ба?":"Временно закрыть сайт для гостей?","Сайт қайта қосылды.":"Сайт снова доступен.","Сайт уақытша тоқтатылды.":"Сайт временно отключён.","Сайт күйін өзгерту мүмкін болмады. Байланыс пен рұқсатты тексеріңіз.":"Не удалось изменить статус сайта. Проверьте подключение и доступ.",Өшіру:"Удалить","Мекеме атауын жазыңыз.":"Введите название заведения.","Сақталып жатыр…":"Сохраняем…","Мекемені сақтау мүмкін болмады.":"Не удалось сохранить заведение.","Клиенттер жүктеліп жатыр…":"Загружаем клиентов…","Клиенттер тізімі жүктелмеді.":"Не удалось загрузить список клиентов.","Жаңа құпиясөздер сәйкес келмейді.":"Новые пароли не совпадают.","Құпиясөз өзгертілді.":"Пароль изменён.","Қазіргі құпиясөзді тексеріңіз.":"Проверьте текущий пароль.","Құпиясөзді өзгерту мүмкін болмады.":"Не удалось сменить пароль.","Кіру бетін жүктеу мүмкін болмады. Бетті жаңартып көріңіз.":"Не удалось загрузить страницу входа. Обновите страницу.","Жаңа санат":"Новая категория","Санатты ішіндегі барлық жазбамен бірге өшіресіз бе?":"Удалить категорию вместе со всеми записями?","Атауын жазыңыз.":"Введите название.","Бағаны теңгемен, бүтін санмен жазыңыз.":"Введите цену в тенге целым числом.","Санат атауын жазыңыз.":"Введите название категории.","Тізім тым үлкен. Кейбір атауларды қысқартып немесе жолдарды азайтып көріңіз.":"Слишком большой список. Сократите названия или удалите часть строк.","Мейрамхана / Кафе":"Ресторан / Кафе","Автожуу / Детейлинг":"Автомойка / Детейлинг",Қонақүй:"Гостиница","Сұлулық салоны / Барбершоп":"Салон красоты / Барбершоп",Дүкен:"Магазин","Фитнес жаттықтырушысы / Спорт орталығы":"Фитнес-тренер / Спортивный центр","Клиника / Стоматология":"Клиника / Стоматология","Әмбебап / Басқа сала":"Другое"},x=()=>c.lang==="ru";function i(e){return x()&&Object.hasOwn(ie,e)?ie[e]:e}function Ae(e){let t=new Map(Object.entries(ie).map(([s,a])=>[a,s]));function n(s){let a=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);for(;a.nextNode();){let r=a.currentNode;if(r.parentElement?.closest("style,textarea,#editor-subtitle,#dashboard-clients,#editing-business-id,.menu-category-summary,#setting-menu > summary"))continue;let d=r.data.trim().replace(/\s+/g," "),u=t.get(d)||d;Object.hasOwn(ie,u)&&(r.data=r.data.replace(r.data.trim(),i(u)))}for(let r of s.querySelectorAll("[placeholder],[aria-label]"))for(let d of["placeholder","aria-label"]){let u=r.getAttribute(d);u&&r.setAttribute(d,i(t.get(u)||u))}for(let r of s.querySelectorAll("template"))n(r.content)}function o(){document.documentElement.lang=c.lang;for(let s of document.querySelectorAll(".editor-language button"))s.setAttribute("aria-pressed",String(s.dataset.lang===c.lang));n(document.querySelector("main")),e()}for(let s of document.querySelectorAll(".editor-language button"))s.onclick=()=>{Se(s.dataset.lang),o()};o()}var Fe=`<style>#generator-modal>.bento-card{padding:14px;max-height:96dvh;background:var(--shell-bg)}#editor-subtitle{font-size:14px;overflow-wrap:anywhere}#lock-admin-btn{white-space:nowrap;min-height:40px}.settings-list{display:flex;flex-direction:column;gap:9px;min-height:0;overscroll-behavior:contain}.settings-group{flex:none;background:var(--card-bg);border:1px solid var(--card-border);border-radius:20px}.setting+.setting{border-top:1px solid var(--card-border)}.setting>summary{display:flex;align-items:center;gap:12px;list-style:none;cursor:pointer;padding:12px 15px;font-size:15px;line-height:1.4;border-radius:16px}.setting>summary::-webkit-details-marker{display:none}.setting>summary:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}.setting>summary>svg{flex:none;width:22px;height:22px;fill:none;stroke:var(--text-muted);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.setting>summary small{display:block;font-size:12px;color:var(--text-secondary);font-weight:400}.setting>summary:after{content:"";margin-left:auto;width:9px;height:9px;flex:none;border:solid var(--text-muted);border-width:0 2px 2px 0;transform:rotate(-45deg)}.setting[open]>summary:after{transform:rotate(45deg);border-color:var(--accent)}.setting[open]>summary>svg{stroke:var(--accent)}.setting[open]>summary{background:var(--accent-soft);margin-bottom:12px}#generated-link-box{flex:none}.setting-body{padding:0 10px 12px;overflow-wrap:anywhere}.setting-body fieldset,.setting-body input,.setting-body select,.setting-body textarea{min-width:0;max-width:100%}.setting-body input:not([type=checkbox],[type=color]),.setting-body select,.setting-body textarea{font-size:16px}.setting-body label{font-size:13px}#setting-brand .flex,#accent-swatches{flex-wrap:wrap;row-gap:8px}#setting-blocks .grid{grid-template-columns:1fr}#setting-blocks label{justify-content:space-between;flex-direction:row-reverse;min-height:46px;font-size:14px;font-weight:600}#setting-blocks input{appearance:none;width:42px;height:25px;border-radius:24px;background:#89919d;cursor:pointer;padding:3px}#setting-blocks input:before{display:block;content:"";width:19px;height:19px;background:#fff;border-radius:50%}#setting-blocks input:checked{background:#198443}#setting-blocks input:checked:before{transform:translate(17px)}#publish-status:not(:empty){padding:6px}#apply-and-generate-btn{font-size:14px;flex:none}@media(max-width:380px){#setting-wifi .grid{grid-template-columns:1fr}}@media(max-width:639px){#generator-modal>.bento-card{width:100%;max-width:none;height:100%;max-height:100%;border:0;border-radius:0;padding-top:max(14px,env(safe-area-inset-top));padding-bottom:max(14px,env(safe-area-inset-bottom))}.settings-list{flex:1}.setting>summary{padding-block:clamp(12px,calc(6dvh - 29px),21px)}.settings-list:has(.setting[open]) .setting>summary{padding-block:12px}}#setting-menu>summary strong{min-width:0}#setting-menu>summary small{line-height:1.35}#legacy-menu-text summary{cursor:pointer;font-weight:600;padding:10px 0}.editor-language{display:inline-flex;border:1px solid var(--card-border);border-radius:20px;padding:2px;background:var(--card-bg);flex:none}.editor-language button,#admin-dashboard .editor-language button{background:transparent;color:var(--text-secondary);font-weight:700;font-size:12px;border:0;border-radius:18px;min-height:34px;padding:0 9px}.editor-language [aria-pressed=true],#admin-dashboard .editor-language [aria-pressed=true]{background:var(--accent);color:var(--accent-contrast)}#pin-security-modal .editor-language{margin:0 auto 12px}#generator-modal .bento-card>:first-child,.dashboard-header{flex-wrap:wrap;gap:6px}#generator-modal .bento-card>:first-child>:last-child{margin-left:auto}#exit-dialog form{display:grid;gap:10px}#exit-dialog button{min-height:44px}#exit-dialog [value=discard]{color:#dc4545}#exit-dialog h2{line-height:1.35}#editor-title{line-height:1.3}
.password-field{position:relative}.password-field input{padding-right:3.25rem}#password-visibility{position:absolute;right:0;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:48px;height:44px;background:transparent;border:0;color:var(--text-secondary);cursor:pointer;border-radius:12px}#password-visibility:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}#password-visibility[aria-pressed=false] .eye-slash{display:none}</style><section id="admin-dashboard" hidden aria-labelledby="dashboard-title">
<header class="dashboard-header">
<div><p>Smart NFC Astana</p><h1 id="dashboard-title">Клиенттер</h1></div>
<div class="editor-language"><button type="button" data-lang="kk">ҚАЗ</button><button type="button" data-lang="ru">РУС</button></div><button type="button" id="dashboard-logout">Шығу</button>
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
<div class="editor-language"><button type="button" data-lang="kk">ҚАЗ</button><button type="button" data-lang="ru">РУС</button></div>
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
<div class="password-field">
<input type="password" id="pin-code-input" required placeholder="Құпиясөз" aria-label="Құпиясөз"
autocomplete="current-password" class="themed-input w-full px-3 py-3 rounded-2xl">
<button type="button" id="password-visibility" aria-label="Құпиясөзді көрсету" aria-pressed="false">
<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
<circle cx="12" cy="12" r="3"/>
<path class="eye-slash" d="M3 3l18 18"/>
</svg>
</button>
</div>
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
<div class="editor-language"><button type="button" data-lang="kk">ҚАЗ</button><button type="button" data-lang="ru">РУС</button></div>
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
<summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 4H19V21H5ZM9 9H15M9 13H15M9 17H13"/></svg><strong>Мәзір және баға<small>Санаттар, бағалар, суреттер</small></strong></summary>
<div class="setting-body space-y-3">
<fieldset class="p-3.5 rounded-2xl themed-input space-y-2">
<legend class="text-xs font-bold px-1">Мәзір / Прайс</legend>
<div id="menu-categories" class="menu-categories"></div>
<div class="menu-category-actions">
<button id="add-menu-category" type="button" class="menu-editor-button">+ Санат қосу</button>
<button id="save-menu-categories" type="button" class="menu-editor-button accent-bg">Тізімді сақтау</button>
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
<button type="button" class="delete-dish menu-editor-button" aria-label="Жолды алып тастау">×</button>
</div>
</template>
<details id="legacy-menu-text">
<summary>Мәзірді мәтінмен жазу</summary>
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
<dialog id="exit-dialog" class="cabinet-dialog" aria-labelledby="exit-title">
<form method="dialog">
<h2 id="exit-title"></h2>
<button value="save" class="dashboard-primary"></button>
<button value="discard"></button>
<button value="cancel" autofocus></button>
</form>
</dialog>
`;function Re(e){let t;function n(){clearTimeout(t),history.state?.nfcGuard||history.pushState({nfcGuard:!0},"")}n(),document.addEventListener("click",o=>{o.isTrusted&&n()},!0),document.addEventListener("keydown",n,!0),window.addEventListener("pagehide",()=>clearTimeout(t)),window.addEventListener("pageshow",o=>{o.persisted&&n()}),window.addEventListener("popstate",o=>{o.state?.nfcGuard||(e()?n():t=setTimeout(n,2400))})}var be={restaurant:["🍽️","Мәзір және баға","Тағамдар мен сусындар","Меню и цены","Блюда и напитки"],detailing:["🚘","Қызметтер мен бағалар","Автожуу және күтім түрлері","Услуги и цены","Мойка и уход за авто"],hotel:["🛏️","Бөлмелер мен бағалар","Бөлме түрлері және тұру шарттары","Номера и цены","Типы номеров и условия проживания"],beauty:["✂️","Қызметтер мен бағалар","Қызмет түрлері мен портфолио","Услуги и цены","Виды услуг и портфолио"],retail:["🛍️","Тауарлар каталогы","Тауарлар мен бағалар","Каталог товаров","Ассортимент и цены"],fitness:["🏋️","Жаттығу кестесі","Жаттығулар, бағалар және портфолио","Расписание тренировок","Занятия, цены и портфолио"],clinic:["🩺","Қабылдау және бағалар","Дәрігерлер мен қызметтер","Приём и цены","Специалисты и услуги"],universal:["📋","Қызметтер мен бағалар","Ұсыныстар мен ақпарат","Услуги и цены","Предложения и информация"]};function fe(e,t="kk"){let[n,o,s,a,r]=Object.hasOwn(be,e)?be[e]:be.universal;return t==="ru"?{icon:n,title:a,description:r}:{icon:n,title:o,description:s}}var pt={restaurant:["Тағам","Сусындар","Мәзір мәтіні","Латте — 1 500 ₸","Мәзір"],detailing:["Қызмет","Кешенді жуу","Қызмет сипаттамасы","Ішкі және сыртқы тазалау — 60 минут","Жұмыс үлгілері"],hotel:["Бөлме","Екі кісілік бөлмелер","Тұру шарттары","Кіру 14:00, шығу 12:00. Баға бір тәулікке берілген.","Бөлмелер"],beauty:["Қызмет","Шаш қию","Қызметтер туралы","Шеберді алдын ала таңдауға болады.","Портфолио"],retail:["Тауар","Аяқ киім","Тауарлар мен жеткізу","Қала ішінде жеткіземіз.","Тауарлар"],fitness:["Жаттығу","Жеке жаттығулар","Жаттығу кестесі","Дүйсенбі, сәрсенбі — 18:00, жұма — 19:00","Портфолио"],clinic:["Қызмет","Дәрігер қабылдауы","Қабылдау кестесі","Терапевт — дүйсенбі мен жұма, 09:00–13:00","Клиника"],universal:["Қызмет","Негізгі қызметтер","Қосымша ақпарат","Қызмет көрсету шарттарын жазыңыз","Қызметтер"]},gt={restaurant:["Блюдо","Напитки","Текст меню","Латте — 1 500 ₸","Меню"],detailing:["Услуга","Комплексная мойка","Описание услуг","Мойка кузова и салона — 60 минут","Примеры работ"],hotel:["Номер","Двухместные номера","Условия проживания","Заезд в 14:00, выезд в 12:00. Цена за сутки.","Номера"],beauty:["Услуга","Стрижки","Об услугах","Можно заранее выбрать мастера.","Портфолио"],retail:["Товар","Обувь","Товары и доставка","Доставляем по городу.","Товары"],fitness:["Тренировка","Персональные тренировки","Расписание тренировок","Пн, ср — 18:00, пт — 19:00","Портфолио"],clinic:["Услуга","Приём врача","График приёма","Терапевт — пн и пт, 09:00–13:00","Клиника"],universal:["Услуга","Основные услуги","Дополнительная информация","Опишите условия оказания услуг","Услуги"]};function ae(e){let{title:t,description:n,icon:o}=fe(e,x()?"ru":"kk"),s=x()?gt:pt,[a,r,d,u,h]=Object.hasOwn(s,e)?s[e]:s.universal,y=B=>document.getElementById(B),I=y("setting-menu");I.querySelector("summary strong").firstChild.textContent=t,I.querySelector("summary small").textContent=n,I.querySelector("legend").textContent=e==="fitness"?x()?"Тренировки и цены":"Жаттығулар мен бағалар":t,y("blk-menu").nextElementSibling.textContent=o+" "+t,y("legacy-menu-text").querySelector("summary").textContent=d,y("inp-menu-text").placeholder=u,y("inp-menu-text").setAttribute("aria-label",d),I.querySelector('[for="inp-menu-url"]').textContent=h+(x()?" · ссылка":" · сілтеме"),I.querySelector('[for="inp-menu-images"]').textContent=h+(x()?" · фото (до 5)":" · суреттер (5-ке дейін)");for(let B of[I,y("menu-category-template").content,y("menu-dish-template").content]){for(let S of B.querySelectorAll(".category-name"))S.placeholder=(x()?"Например, ":"Мысалы, ")+r;for(let S of B.querySelectorAll(".add-dish"))S.textContent=x()?"+ "+a:"+ "+a+" қосу";for(let S of B.querySelectorAll(".dish-name"))S.parentElement.firstChild.textContent=x()?a:a+" атауы"}}function Ue(e){try{let t=new URL(e);return["http:","https:"].includes(t.protocol)&&!t.username&&!t.password?t.href:""}catch{return""}}function he(e){let t=Ue(e);if(!t)return"";let n=new URL(t);return n.protocol==="https:"&&/(^|\.)tiktok\.com$/.test(n.hostname)?t:""}function ye(e){if(typeof e!="string"||!e||e.length>6e4)return[];try{let t=JSON.parse(e);return Array.isArray(t)?t.flatMap(n=>{if(typeof n?.name!="string"||!n.name.trim()||!Array.isArray(n.items))return[];let o=n.items.filter(s=>typeof s?.name=="string"&&s.name.trim()&&Number.isSafeInteger(s.price)&&s.price>=0&&s.price<=999999999);return o.length?[{name:n.name,items:o}]:[]}):[]}catch{return[]}}var xe=5,Ne=12e4,Me=/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i;function re(e){return Array.isArray(e)?e.slice(0,xe).filter(t=>typeof t=="string"&&t.length<=Ne&&Me.test(t)):[]}async function De(e){if(e.size>20*1024*1024||!e.type.startsWith("image/"))throw new Error("unsupported-image");let t=URL.createObjectURL(e);try{let n=new Image;n.src=t,await n.decode();let o=document.createElement("canvas"),s=o.getContext("2d");for(let a of[1600,1300,1e3,750]){let r=Math.min(1,a/Math.max(n.width,n.height));o.width=Math.max(1,Math.round(n.width*r)),o.height=Math.max(1,Math.round(n.height*r)),s.fillStyle="#fff",s.fillRect(0,0,o.width,o.height),s.drawImage(n,0,0,o.width,o.height);for(let d of[.85,.7,.55,.4]){let u=o.toDataURL("image/jpeg",d);if(u.length<=Ne&&Me.test(u))return u}}throw new Error("compressed-image-too-large")}finally{URL.revokeObjectURL(t)}}var K=()=>document.getElementById("menu-categories");function Pe(e){return document.getElementById(e).content.firstElementChild.cloneNode(!0)}function qe(e,t){let n=Pe("menu-dish-template"),o=n.querySelector(".dish-name");return o.value=t?.name||"",n.querySelector(".dish-price").value=t?.price??"",n.querySelector(".delete-dish").onclick=()=>n.remove(),e.append(n),o}function $e(e){let t=Pe("menu-category-template"),n=t.querySelector(".category-name"),o=t.querySelector(".menu-dishes");n.value=e?.name||"";let s=t.querySelector("summary");function a(){s.textContent=n.value.trim()||i("Жаңа санат")}a(),n.addEventListener("input",a),t.querySelector(".add-dish").onclick=()=>qe(o).focus(),t.querySelector(".delete-category").onclick=()=>{if(![...o.querySelectorAll(".dish-price, .dish-name")].some(r=>r.value.trim())){t.remove();return}confirm(i("Санатты ішіндегі барлық жазбамен бірге өшіресіз бе?"))&&t.remove()};for(let r of e?.items||[{}])qe(o,r);return K().append(t),n}function Oe(){document.getElementById("add-menu-category").onclick=()=>{let e=$e();e.closest("details").open=!0,e.focus()},K().addEventListener("input",e=>{e.target.matches(".dish-name, .dish-price")&&e.target.value.trim()&&(document.getElementById("blk-menu").checked=!0)})}function _e(e){K().replaceChildren();for(let t of e)$e(t)}function We(){for(let e of K().children)e.open=!1}function Ge(){let e=[];for(let n of K().children){let o=n.querySelector(".category-name"),s=[];for(let a of n.querySelector(".menu-dishes").children){let r=a.querySelector(".dish-name"),d=a.querySelector(".dish-price");if(!(!r.value.trim()&&!d.value.trim())){if(!r.value.trim())return{input:r,error:i("Атауын жазыңыз.")};if(!/^\d{1,9}$/.test(d.value.trim()))return{input:d,error:i("Бағаны теңгемен, бүтін санмен жазыңыз.")};s.push({name:r.value.trim(),price:Number(d.value.trim())})}}if(s.length){if(!o.value.trim())return{input:o,error:i("Санат атауын жазыңыз.")};e.push({name:o.value.trim(),items:s})}}let t=e.length?JSON.stringify(e):"";return new TextEncoder().encode(t).length>6e4?{error:i("Тізім тым үлкен. Кейбір атауларды қысқартып немесе жолдарды азайтып көріңіз.")}:{value:t}}var X={restaurant:{label:"Мейрамхана / Кафе",accent:"#D4AF37"},detailing:{label:"Автожуу / Детейлинг",accent:"#2563EB"},hotel:{label:"Қонақүй",accent:"#8B5A3C"},beauty:{label:"Сұлулық салоны / Барбершоп",accent:"#A43B71"},retail:{label:"Дүкен",accent:"#227553"},fitness:{label:"Фитнес жаттықтырушысы / Спорт орталығы",accent:"#235FAC"},clinic:{label:"Клиника / Стоматология",accent:"#137977"},universal:{label:"Әмбебап / Басқа сала",accent:"#52637E"}};function le(e){e.replaceChildren(...Object.entries(X).map(([t,n])=>new Option(i(n.label),t)))}var f=null;function He(e,t){return!f||c.editorRole!=="admin"?null:f.collection("businesses").onSnapshot({includeMetadataChanges:!0},n=>{if(n.metadata.fromCache||c.editorRole!=="admin")return;let o=n.docs.map(s=>{let{name:a,subtitle:r,address:d,sitePaused:u}=s.data();return{companyId:s.id,name:a||s.id,subtitle:r,address:d,sitePaused:u===!0}}).sort((s,a)=>s.name.localeCompare(a.name));e(o)},t)}function je(){if(!window.firebase)return!1;try{return firebase.apps.length||firebase.initializeApp(Ce),f=firebase.firestore(),!0}catch(e){return console.error("Firebase:",e.code),!1}}async function Ve(e,t){if(!f)throw new Error("firebase-unavailable");let n=firebase.auth();await n.setPersistence(firebase.auth.Auth.Persistence.NONE);let{user:o}=await n.signInWithEmailAndPassword(e,t);try{let s=Z();if(s==="admin"){if(!(await f.collection("admins").doc(o.uid).get({source:"server"})).exists)throw new Error("admin-required");return"admin"}let a=P();if(s!=="owner"||!a)throw new Error("owner-required");if((await f.collection("businessOwners").doc(a).get({source:"server"})).data()?.uid!==o.uid)throw new Error("owner-required");return"owner"}catch(s){throw await de(),s}}async function de(){f&&await firebase.auth().signOut()}async function we(e){let t=await f.collection("businesses").doc(e).get({source:"server"});return t.exists?oe(t.data()):null}async function ze(e){return(await f.collection("businessOwners").doc(e).get({source:"server"})).data()?.uid||""}async function Qe(e,t){if(c.editorRole!=="admin")throw new Error("admin-required");let n=f.collection("businessOwners").doc(e);t?await n.set({uid:t}):await n.delete()}async function Ye(e,t){if(c.editorRole!=="admin")throw new Error("admin-required");await f.collection("businesses").doc(e).update({sitePaused:t})}function Je(e){return f.collection("previousProfiles").doc(e).get({source:"server"})}async function ce(e,t,n=!1,o=0){let s=c.editorRole==="admin"||c.editorRole==="owner"&&!n&&t===P();if(!t||!f||!firebase.auth().currentUser||!s)throw new Error("admin-required");let a=f.collection("businesses").doc(t),r={...e,blocks:se(e.blocks),updatedAt:firebase.firestore.FieldValue.serverTimestamp()};await f.runTransaction(async d=>{let u=await d.get(a);if(n&&u.exists)throw new Error("id-exists");if(!n&&!u.exists)throw new Error("missing-business");if(n)d.set(a,r);else{if((u.data().version||0)!==o)throw new Error("stale");d.set(f.collection("previousProfiles").doc(t),u.data()),d.set(a,{...r,version:o+1},{merge:!0})}}),Te(t,e)}async function Ze(e){if(!f||!e||c.editorRole!=="admin")throw new Error("admin-required");let t=f.batch();t.delete(f.collection("businesses").doc(e)),t.delete(f.collection("businessOwners").doc(e)),t.delete(f.collection("previousProfiles").doc(e)),await t.commit();try{localStorage.removeItem(`${V}_${e}`)}catch{}}var Ke={kk:{bonusBadge:"Арнайы бонус / Сыйлық",rateTitle:"Қызмет көрсетуді бағалаңыз:",rateSub:"Сіздің пікіріңіз бізге күн сайын жақсаруға көмектеседі",pickStar:"Жұлдызшаны таңдаңыз ↑",yourRatingLow:e=>`Сіздің бағаңыз: ${e} ★ (Пікір жазу үшін басыңыз)`,yourRatingHigh:e=>`Керемет! Сіздің бағаңыз: ${e} ★`,modalRatingLow:e=>`Таңдалған баға: ${e} ★`,modalRatingHigh:e=>`Бағаңыз: ${e} ★`,modalReviewTitle:"Қызметті бағалау",modalReviewSub:"Пікіріңіз біз үшін өте маңызды",lowTitle:"Қызметімізді жақсартуға көмектесіңіз",lowSub:"Пікіріңізді WhatsApp арқылы жібере аласыз.",tags:["Қызмет көрсету","Сапа","Тазалық","Күту уақыты"],msgPlaceholder:"Ұсынысыңызды немесе ескертуіңізді осында жазыңыз...",waBtn:"WhatsApp арқылы жіберу",waCardTitle:"WhatsApp",waCardDesc:"Чатты ашу",waGreeting:(e,t)=>`Сәлеметсіз бе! "${e}" мекемесіне кері байланыс${t?` (${t}★)`:""}:`,waCategory:"Санаты",waDefaultMsg:"Қызмет көрсету бойынша ескертуім бар.",copyReview:"Көшіру",gisBtn:"⭐ 2GIS-те пікір қалдыру",gisWebBtn:"Браузерде ашу",copiedBtn:"Көшірілді! ✓",copiedToast:"Көшірілді! ✓",wifiTitle:"Wi-Fi-ға қосылу",wifiSub:e=>`Тегін интернет • ${e}`,wifiNoPass:"Құпиясөзсіз",wifiQrHint:"Камерамен QR-кодты сканерлеңіз немесе құпиясөзді көшіріңіз",wifiSsidLabel:"Желі атауы (Wi-Fi):",wifiPwdLabel:"Құпиясөз:",wifiCopyBtn:"Құпиясөзді көшіру",igTitle:"Instagram парақшамыз",igDesc:"Жаңалықтар, акциялар және фотолар"},ru:{bonusBadge:"Специальный бонус / Подарок",rateTitle:"Оцените наш сервис:",rateSub:"Ваш отзыв помогает нам становиться лучше каждый день",pickStar:"Выберите оценку ↑",yourRatingLow:e=>`Ваша оценка: ${e} ★ (Нажмите, чтобы написать отзыв)`,yourRatingHigh:e=>`Отлично! Ваша оценка: ${e} ★`,modalRatingLow:e=>`Выбранная оценка: ${e} ★`,modalRatingHigh:e=>`Ваша оценка: ${e} ★`,modalReviewTitle:"Оценка качества",modalReviewSub:"Ваше мнение очень важно для нас",lowTitle:"Помогите нам улучшить сервис",lowSub:"Вы можете отправить отзыв в WhatsApp.",tags:["Обслуживание","Качество","Чистота","Время ожидания"],msgPlaceholder:"Напишите здесь ваше пожелание или замечание...",waBtn:"Отправить в WhatsApp",waCardTitle:"WhatsApp",waCardDesc:"Открыть чат",waGreeting:(e,t)=>`Здравствуйте! Обратная связь по заведению "${e}"${t?` (${t}★)`:""}:`,waCategory:"Категория",waDefaultMsg:"Есть замечание по качеству обслуживания.",copyReview:"Копировать",gisBtn:"⭐ Оставить отзыв в 2GIS",gisWebBtn:"Открыть в браузере",copiedBtn:"Скопировано! ✓",copiedToast:"Скопировано! ✓",wifiTitle:"Подключиться к Wi-Fi",wifiSub:e=>`Бесплатный интернет • ${e}`,wifiNoPass:"Без пароля",wifiQrHint:"Отсканируйте QR-код камерой или скопируйте пароль",wifiSsidLabel:"Название сети (Wi-Fi):",wifiPwdLabel:"Пароль:",wifiCopyBtn:"Скопировать пароль",igTitle:"Наш Instagram",igDesc:"Новости, акции и фотографии"}};function ft(){return Ke[c.lang]||Ke.kk}function Xe(e,t){let n=(e||"#D4AF37").replace("#","");if(n.length!==6)return`rgba(212, 175, 55, ${t})`;let[o,s,a]=[0,2,4].map(r=>parseInt(n.substring(r,r+2),16));return`rgba(${o}, ${s}, ${a}, ${t})`}function ht(e){let t=(e||"#D4AF37").replace("#","");if(t.length!==6)return"#09090B";let[n,o,s]=[0,2,4].map(a=>parseInt(t.substring(a,a+2),16));return(.299*n+.587*o+.114*s)/255>.6?"#09090B":"#FFFFFF"}function Y(e,t){let n=document.documentElement,o=e==="light"?"light":"dark";n.setAttribute("data-theme",o);let s=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#D4AF37";n.style.setProperty("--accent",s),n.style.setProperty("--accent-soft",Xe(s,o==="light"?.12:.15)),n.style.setProperty("--accent-border",Xe(s,.42)),n.style.setProperty("--accent-contrast",ht(s));let a=document.getElementById("public-theme-toggle-btn");a&&(a.textContent=o==="light"?"🌙":"☀️")}function R(e){let t=document.getElementById("toast-notification");t.textContent=e,t.classList.remove("hidden"),clearTimeout(window._toastTimer),window._toastTimer=setTimeout(()=>t.classList.add("hidden"),2400)}function ee(e,t,n){let o=ft(),s=()=>{R(o.copiedToast),t?.()},a=()=>{let r=document.createElement("textarea");r.value=e,r.style.cssText="position:fixed;opacity:0;",(document.querySelector("dialog[open]")||document.body).appendChild(r),r.select();let u=!1;try{u=document.execCommand("copy")}catch{}finally{r.remove()}u?s():n?.()};if(navigator.clipboard?.writeText)try{navigator.clipboard.writeText(e).then(s,a)}catch{a()}else a()}var v=e=>document.getElementById(e);function et({edit:e,remove:t,logout:n}){let o=v("admin-dashboard"),s=v("dashboard-clients"),a=v("dashboard-status"),r=v("client-dialog"),d=v("client-form");le(v("new-business-type"));let u=v("client-form-status"),h=d.querySelector('button[type="submit"]'),y=v("client-cancel"),I,B=[],S=!1,H=v("client-search");H.oninput=T;function w(E,C){let b=document.createElement("button");return b.type="button",b.textContent=E,b.onclick=C,b}function T(){a.textContent=B.length?"":i("Клиенттер әлі қосылмаған.");let E=H.value.trim().toLocaleLowerCase();s.replaceChildren();for(let[C,{companyId:b,name:L,address:A,subtitle:F,sitePaused:O}]of B.entries()){let M=String(C+1).padStart(3,"0");if(![M,L,A,F,b].join(" ").toLocaleLowerCase().includes(E))continue;let l=document.createElement("article");l.className="client-card";let m=document.createElement("h2");m.textContent=`${M} · ${L}`;let p=document.createElement("p");p.textContent=[A||F,O&&i("Сайт тоқтатылған")].filter(Boolean).join(" · "),l.append(m,p);let N=document.createElement("details"),_=document.createElement("summary");_.textContent=i("Толық ID");let D=document.createElement("p");D.textContent=b,N.append(_,D,w(i("ID көшіру"),()=>ee(b))),l.append(N);let W=document.createElement("div");W.className="cabinet-actions",W.append(w(i("Ашу"),()=>e(b)),w(i("NFC сілтемесі"),()=>ee(Q(b))),w(O?i("Сайтты қайта қосу"):i("Сайтты уақытша тоқтату"),async()=>{if(S)return;let j=O?i("Қонақтарға сайтты қайта ашасыз ба?"):i("Қонақтар үшін сайтты уақытша тоқтатасыз ба?");if(confirm(`${L} · ${b}
${j}`)){S=!0;try{await Ye(b,!O),a.textContent=O?i("Сайт қайта қосылды."):i("Сайт уақытша тоқтатылды.")}catch{a.textContent=i("Сайт күйін өзгерту мүмкін болмады. Байланыс пен рұқсатты тексеріңіз.")}finally{S=!1}}}),w(i("Өшіру"),async()=>{let j=await t({companyId:b,name:L});j&&(a.textContent=j)})),l.append(W),s.append(l)}}return d.onsubmit=async E=>{if(E.preventDefault(),h.disabled)return;let C=Object.fromEntries(new FormData(d)),b=C.name.trim();if(!b){u.textContent=i("Мекеме атауын жазыңыз.");return}let L=crypto.randomUUID().replaceAll("-",""),A=C.gisUrl.trim(),F=C.whatsapp.trim();h.disabled=!0,y.disabled=!0,u.textContent=i("Сақталып жатыр…");try{await ce({name:b,gisUrl:A,whatsapp:F,subtitle:C.subtitle.trim(),type:C.type,theme:"dark",accent:X[C.type].accent,logo:"",bonusText:"",menuUrl:"",wifiName:"",wifiPass:"",instagramUrl:"",blocks:{...$,showBonus:!1,showRating:!!A,showMenu:!1,showWifi:!1,showInstagram:!1,showWhatsapp:!!F}},L,!0),r.close(),await e(L,!0)}catch{u.textContent=i("Мекемені сақтау мүмкін болмады.")}finally{h.disabled=!1,y.disabled=!1}},r.addEventListener("cancel",E=>{h.disabled&&E.preventDefault()}),v("create-client").onclick=()=>{d.reset(),u.textContent="",r.showModal()},y.onclick=()=>r.close(),v("dashboard-logout").onclick=n,{render:T,show(){o.hidden=!1,a.textContent=i("Клиенттер жүктеліп жатыр…"),I=He(E=>{B=E,T()},()=>{a.textContent=i("Клиенттер тізімі жүктелмеді.")})},hide(){B=[],I?.(),I=null,s.replaceChildren(),o.hidden=!0}}}function tt(){let e=v("owner-password-dialog"),t=v("owner-password-form"),n=v("owner-password-status"),o=t.querySelector('button[type="submit"]'),s=v("owner-password-cancel");v("owner-password-open").onclick=()=>e.showModal(),s.onclick=()=>e.close(),e.addEventListener("cancel",a=>{o.disabled&&a.preventDefault()}),e.addEventListener("close",()=>{t.reset(),n.textContent=""}),t.onsubmit=async a=>{if(a.preventDefault(),o.disabled)return;let{currentPassword:r,newPassword:d,repeatPassword:u}=Object.fromEntries(new FormData(t));if(d!==u){n.textContent=i("Жаңа құпиясөздер сәйкес келмейді.");return}o.disabled=!0,s.disabled=!0;try{let h=firebase.auth().currentUser;if(!h?.email)throw new Error("session-required");let y=firebase.auth.EmailAuthProvider.credential(h.email,r);await h.reauthenticateWithCredential(y),await h.updatePassword(d),e.close(),R(i("Құпиясөз өзгертілді."))}catch(h){n.textContent=["auth/wrong-password","auth/invalid-credential"].includes(h.code)?i("Қазіргі құпиясөзді тексеріңіз."):i("Құпиясөзді өзгерту мүмкін болмады.")}finally{o.disabled=!1,s.disabled=!1}}}var U,ve=0,k,J=0,g=!1,G=[],ue,ge="",Ee=!1;function me(){let e=Array.from(document.querySelectorAll("#menu-categories input"),t=>t.value);return JSON.stringify([nt(),e])}function te(){let e=document.getElementById("menu-upload-list");e.replaceChildren(),G.forEach((t,n)=>{let o=document.createElement("li");o.className="flex items-center gap-3 text-xs";let s=document.createElement("img");s.src=t,s.alt=x()?"Фото "+(n+1):`${n+1}-сурет`,s.className="w-16 h-16 object-contain rounded-lg";let a=document.createElement("button");a.type="button",a.textContent=x()?"Удалить фото "+(n+1):`${n+1}-суретті өшіру`,a.onclick=()=>{g||(G.splice(n,1),te())},o.append(s,a),e.append(o)})}function yt(e,t){let n=new FileReader;n.onload=o=>{let s=new Image;s.onload=()=>{let a=document.createElement("canvas");a.width=a.height=140;let r=Math.min(s.width,s.height);a.getContext("2d").drawImage(s,(s.width-r)/2,(s.height-r)/2,r,r,0,0,140,140),t(a.toDataURL("image/jpeg",.82))},s.src=o.target.result},n.readAsDataURL(e)}function xt(){return{showBonus:!!document.getElementById("blk-bonus")?.checked,showRating:!!document.getElementById("blk-rating")?.checked,showMenu:!!document.getElementById("blk-menu")?.checked,showWifi:!!document.getElementById("blk-wifi")?.checked,showInstagram:!!document.getElementById("blk-instagram")?.checked,showTikTok:document.getElementById("blk-tiktok").checked,showWhatsapp:!!document.getElementById("blk-whatsapp")?.checked}}function wt(e){let t={...$,...e||{}};document.getElementById("blk-bonus")&&(document.getElementById("blk-bonus").checked=t.showBonus),document.getElementById("blk-rating")&&(document.getElementById("blk-rating").checked=t.showRating),document.getElementById("blk-menu")&&(document.getElementById("blk-menu").checked=t.showMenu),document.getElementById("blk-wifi")&&(document.getElementById("blk-wifi").checked=t.showWifi),document.getElementById("blk-instagram")&&(document.getElementById("blk-instagram").checked=t.showInstagram),document.getElementById("blk-tiktok").checked=t.showTikTok,document.getElementById("blk-whatsapp")&&(document.getElementById("blk-whatsapp").checked=t.showWhatsapp)}function nt(){let e=document.getElementById("inp-logo-url").value.trim();return{type:document.getElementById("inp-business-type").value||"universal",theme:k.theme||"dark",accent:document.getElementById("inp-accent-picker").value||"#D4AF37",logo:e||c.uploadedDataUrlLogo,name:document.getElementById("inp-name").value.trim()||"МЕКЕМЕ АТАУЫ",subtitle:document.getElementById("inp-subtitle").value.trim(),gisUrl:document.getElementById("inp-gis").value.trim()||"https://2gis.kz",whatsapp:document.getElementById("inp-wa").value.trim(),bonusText:document.getElementById("inp-bonus").value.trim(),menuUrl:document.getElementById("inp-menu-url").value.trim(),menuText:document.getElementById("inp-menu-text").value.trim(),menuImages:G,wifiName:document.getElementById("inp-wifi-name").value.trim(),wifiPass:document.getElementById("inp-wifi-pass").value.trim(),instagramUrl:document.getElementById("inp-ig").value.trim(),tiktokUrl:document.getElementById("inp-tiktok").value.trim(),address:document.getElementById("inp-address").value.trim(),businessHours:document.getElementById("inp-hours").value.trim(),infoNote:document.getElementById("inp-info-note").value.trim(),blocks:xt()}}function pe(e){document.getElementById("inp-business-type").value=Object.hasOwn(X,e.type)?e.type:"universal";let t=e.theme==="light";document.getElementById("theme-light-btn").className=t?"px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition":"px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65",document.getElementById("theme-dark-btn").className=t?"px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65":"px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition",document.getElementById("inp-accent-picker").value=e.accent||"#D4AF37",document.querySelectorAll("#accent-swatches button").forEach(n=>{let o=n.dataset.color.toLowerCase()===(e.accent||"").toLowerCase();n.style.borderColor=o?"var(--text-primary)":"transparent",n.style.transform=o?"scale(1.12)":"scale(1)"})}function ot(e,t=!0){t&&(_e(ye(e.menuCatalog)),document.getElementById("legacy-menu-text").open=!1,document.getElementById("menu-editor-status").textContent=""),c.uploadedDataUrlLogo=e.logo?.startsWith("data:")?e.logo:"",document.getElementById("inp-logo-url").value=e.logo&&!e.logo.startsWith("data:")?e.logo:"",document.getElementById("inp-name").value=e.name||"",document.getElementById("inp-subtitle").value=e.subtitle||"",document.getElementById("inp-gis").value=e.gisUrl||"",document.getElementById("inp-wa").value=e.whatsapp||"",document.getElementById("inp-bonus").value=e.bonusText||"",document.getElementById("inp-menu-url").value=e.menuUrl||"",document.getElementById("inp-menu-text").value=e.menuText||"",document.getElementById("inp-wifi-name").value=e.wifiName||"",document.getElementById("inp-wifi-pass").value=e.wifiPass||"",document.getElementById("inp-ig").value=e.instagramUrl||"",document.getElementById("inp-tiktok").value=e.tiktokUrl||"",document.getElementById("inp-address").value=e.address||"",document.getElementById("inp-hours").value=e.businessHours||"",document.getElementById("inp-info-note").value=e.infoNote||"",k={...e},wt(e.blocks),pe(e),ae(document.getElementById("inp-business-type").value)}function vt(e){let t=Q(e);document.getElementById("generated-url-output").value=t;let n=new TextEncoder().encode(t).length;document.getElementById("nfc-bytes-badge").textContent=`${n} байт (NTAG213: max 144 / NTAG215: max 504)`;let o=document.getElementById("generated-link-box");o.classList.remove("hidden"),o.scrollIntoView({block:"nearest"})}async function Et({companyId:e,name:t}){if(g||c.editorRole!=="admin"||!window.confirm(x()?"Удалить «"+t+"»? Ссылка NFC перестанет работать.":`«${t}» мекемесін (ID: ${e}) өшіру керек пе? Оның NFC сілтемесі енді ашылмайды.`))return;let n=document.getElementById("publish-status");g=!0,n.textContent=i("Мекеме өшіріліп жатыр…");try{return await Ze(e),U===e&&(U=null),n.textContent=i("Мекеме өшірілді."),n.textContent}catch(o){return n.textContent=o.code==="permission-denied"?i("Өшіруге рұқсат жоқ. Firestore ережелерін жаңартыңыз."):i("Мекемені өшіру мүмкін болмады."),n.textContent}finally{g=!1}}function st(e,t){let n=++J;for(let d of document.querySelectorAll(".setting"))d.open=!1;U=e,ve=t.version||0,document.getElementById("editor-subtitle").textContent=t.name||e,G=re(t.menuImages),document.getElementById("inp-menu-images").value="",document.getElementById("menu-upload-status").textContent="",te(),ot(t),ue=me(),Ee=!1,ge="",document.getElementById("inp-logo-file").value="",document.getElementById("editing-business-id").textContent=x()?"ID заведения: "+e:`Мекеме ID: ${e||"—"}`,document.getElementById("publish-status").textContent="",document.getElementById("generated-link-box").classList.add("hidden");let o=document.getElementById("owner-binding"),s=document.getElementById("owner-uid"),a=document.getElementById("owner-status"),r=c.editorRole==="admin";o.classList.toggle("hidden",!r),o.disabled=!0,s.value="",a.textContent="",r&&(a.textContent=i("Рұқсат жүктеліп жатыр…"),ze(e).then(d=>{n===J&&(s.value=d,ge=s.value.trim(),o.disabled=!1,a.textContent="")}).catch(()=>{n===J&&(a.textContent=i("Рұқсатты жүктеу мүмкін болмады."))}))}async function kt(e,t=!1){if(g||c.editorRole!=="admin")return;let n=document.getElementById("publish-status");g=!0,n.textContent=i("Мекеме жүктеліп жатыр…");try{let o=await we(e);if(!o)throw new Error("missing-business");return st(e,o),it(),document.querySelector(".settings-list").scrollTop=0,t&&(document.getElementById("setting-security").open=!0,document.getElementById("owner-binding").scrollIntoView({block:"center"})),!0}catch{n.textContent=i("Мекемені жүктеу мүмкін болмады.")}finally{g=!1}}function it(){let e=c.editorRole==="admin";document.getElementById("editor-title").textContent=e?i("Мекеме баптаулары"):i("Мекеме иесінің кабинеті"),document.getElementById("apply-and-generate-btn").textContent=e?i("Сақтау және NFC сілтемесін көрсету"):i("Өзгерістерді сақтау"),document.getElementById("owner-password-open").classList.toggle("hidden",e),document.getElementById("previous-profile").classList.toggle("hidden",!e),document.querySelector('[data-close="generator-modal"]').classList.toggle("hidden",!e),document.getElementById("generator-modal").classList.remove("hidden")}async function It(){let e=P(),t=e?await we(e):null;if(!t)throw new Error("missing-business");st(e,t),it()}function at(e){let t=Z();if(!t)return;let n=document.getElementById("pin-security-modal"),o=t==="owner"?P():null,s=document.getElementById("close-owner-login");o&&s&&(s.classList.remove("hidden"),s.onclick=()=>{g||window.location.replace(Q(o))});let a=et({edit:async(l,m)=>{await kt(l,m)||R(i("Мекемені жүктеу мүмкін болмады."))},remove:Et,logout:()=>document.getElementById("lock-admin-btn").click()});tt(),Oe();let r=document.getElementById("inp-business-type");le(r),document.getElementById("previous-profile").onclick=async()=>{if(g||c.editorRole!=="admin"||!U||!confirm(i("Алдыңғы нұсқаны ашасыз ба? Сақталмаған өзгерістер ауыстырылады.")))return;g=!0;let l=document.getElementById("publish-status");try{let m=await Je(U);if(!m.exists){l.textContent=i("Алдыңғы нұсқа әлі жоқ.");return}let p=m.data();ot(p),G=re(p.menuImages),te(),l.textContent=i("Алдыңғы нұсқа ашылды. Тексеріп, сақтаңыз.")}catch{l.textContent=i("Нұсқа жүктелмеді. Қайталап көріңіз.")}finally{g=!1}},document.getElementById("login-title").textContent=t==="admin"?i("Бас әкімшіге кіру"):i("Мекеме иесінің кабинетіне кіру"),Ae(()=>{if(document.getElementById("admin-dashboard").hidden||a.render(),U){document.getElementById("editing-business-id").textContent=(x()?"ID заведения: ":"Мекеме ID: ")+U,te(),ae(r.value);for(let l of document.querySelectorAll("#menu-categories .menu-category"))l.querySelector(".category-name").value.trim()||(l.querySelector("summary").textContent=i("Жаңа санат"))}document.getElementById("inp-tiktok").setCustomValidity("")}),n.classList.remove("hidden"),document.getElementById("pin-verify-form").addEventListener("submit",async l=>{l.preventDefault();let m=l.currentTarget.querySelector('[type="submit"]'),p=document.getElementById("pin-code-input"),N=document.getElementById("pin-error-msg");if(!g){g=!0,m.disabled=!0,N.classList.add("hidden");try{if(!await e)throw new Error("firebase-unavailable");c.editorRole=await Ve(document.getElementById("admin-email").value.trim(),p.value),t==="admin"?a.show():await It(),document.getElementById("pin-security-modal").classList.add("hidden")}catch(_){c.editorRole&&await de().catch(()=>{}),c.editorRole=null,console.error("Firebase Auth:",_.code||_.message),N.classList.remove("hidden")}finally{p.value="",m.disabled=!1,g=!1}}});async function d(){if(!g){g=!0;try{if(await de(),a.hide(),++J,c.editorRole=null,document.getElementById("admin-email").value="",document.getElementById("generator-modal").classList.add("hidden"),o){window.location.replace(Q(o));return}n.classList.remove("hidden")}catch{R(i("Аккаунттан шығу сәтсіз аяқталды."))}finally{g=!1}}}async function u(){if(g||!U||c.editorRole!=="admin")return;let l=document.getElementById("owner-binding"),m=document.getElementById("owner-status"),p=document.getElementById("owner-uid").value.trim();g=!0,l.disabled=!0,m.textContent=i("Рұқсат сақталып жатыр…");try{return await Qe(U,p),ge=p,m.textContent=p?i("Иесінің рұқсаты сақталды."):i("Иесінің рұқсаты алынды."),!0}catch{m.textContent=i("Рұқсатты сақтау мүмкін болмады.")}finally{l.disabled=!1,g=!1}}document.getElementById("save-owner-btn").onclick=u,r.addEventListener("change",()=>{k.type=r.value,ae(r.value)}),["dark","light"].forEach(l=>{document.getElementById(`theme-${l}-btn`).addEventListener("click",()=>{k.theme=l,Y(l,k.accent),pe(k)})}),document.querySelectorAll("#accent-swatches button").forEach(l=>{l.addEventListener("click",()=>{k.accent=l.dataset.color,Y(k.theme,k.accent),pe(k)})}),document.getElementById("inp-accent-picker").addEventListener("input",l=>{k.accent=l.target.value,Y(k.theme,k.accent),pe(k)}),document.getElementById("inp-logo-file").addEventListener("change",l=>{if(!l.target.files[0])return;let m=J;yt(l.target.files[0],p=>{m===J&&(c.uploadedDataUrlLogo=p,document.getElementById("inp-logo-url").value="",R(i("Логотип жүктелді ✓")))})}),document.getElementById("clear-logo-btn").addEventListener("click",()=>{c.uploadedDataUrlLogo="",document.getElementById("inp-logo-url").value="",document.getElementById("inp-logo-file").value="",R(i("Логотип өшірілді"))});let h=document.getElementById("inp-menu-images");h.addEventListener("change",async()=>{let l=Array.from(h.files);if(h.value="",g||!l.length)return;let m=document.getElementById("menu-upload-status");if(l.length+G.length>xe){m.textContent=i("Барлығы 5 суретке дейін қосуға болады.");return}g=!0,h.disabled=!0,m.textContent=i("Суреттер өңделіп жатыр…");try{let p=await Promise.all(l.map(De));G.push(...p),document.getElementById("blk-menu").checked=!0,te(),m.textContent=i("Суреттер қосылды. Өзгерістерді сақтаңыз.")}catch{m.textContent=i("Сурет ашылмады. 20 МБ-тан кіші JPG, PNG немесе WebP файлын қолданыңыз.")}finally{h.disabled=!1,g=!1}});for(let l of["inp-menu-text","inp-menu-url"])document.getElementById(l).addEventListener("input",m=>{m.target.value.trim()&&(document.getElementById("blk-menu").checked=!0)});let y=document.getElementById("inp-tiktok");y.addEventListener("input",()=>y.setCustomValidity(""));let I=document.getElementById("lock-admin-btn"),B=document.getElementById("apply-and-generate-btn"),S=document.getElementById("save-menu-categories");async function H(l){if(g||!c.editorRole)return;let m=y.value.trim();if(y.setCustomValidity(m&&!he(m)?i("https:// арқылы басталатын TikTok сілтемесін енгізіңіз."):""),!y.validity.valid){document.getElementById("setting-contact").open=!0,y.reportValidity();return}let p=Ge(),N=document.getElementById("menu-editor-status");if(N.textContent=p.error||"",p.error){document.getElementById("setting-menu").open=!0,p.input?(p.input.closest("details").open=!0,p.input.focus()):N.scrollIntoView({block:"nearest"});return}let _={...nt(),menuCatalog:p.value},D=l?N:document.getElementById("publish-status"),W=U;if(!W){D.textContent=i("Профиль жүктелмеді. NFC сілтемесін қайта ашыңыз немесе жаңа мекеме жасаңыз.");return}if(!navigator.onLine){D.textContent=i("Интернет жоқ. Өзгерістер сақталмады. Байланыс қосылғанда қайта басыңыз.");return}g=!0;let j=me(),ke=[B,S,I];ke.forEach(q=>{q.disabled=!0}),document.getElementById("generated-link-box").classList.add("hidden"),D.textContent=i("Firestore-ға сақталып жатыр…");try{return await ce(_,W,!1,ve),ue=j,Ee=!0,ve++,We(),c.editorRole==="admin"&&vt(W),D.textContent=i("Өзгерістер сақталды."),!0}catch(q){console.error(i("Firestore сақтау қатесі:"),q.code||q.message),D.textContent=q.message==="stale"?i("Деректер басқа терезеде өзгерді. Мәтінді көшіріп, кабинетті қайта ашыңыз."):q.code==="permission-denied"?i("Жазуға рұқсат берілмеді. Аккаунттың осы мекемеге рұқсатын тексеріңіз."):i("Сақтау сәтсіз аяқталды. Байланысты тексеріп, қайталаңыз.")}finally{ke.forEach(q=>{q.disabled=!1}),g=!1}}let w=document.getElementById("generator-modal"),T=document.getElementById("exit-dialog"),E=()=>!w.classList.contains("hidden"),C=()=>c.editorRole==="admin"&&document.getElementById("owner-uid").value.trim()!==ge,b=()=>E()&&(me()!==ue||C()),L=!1,A=0;function F(){w.classList.add("hidden"),document.body.style.overflow="",A=0}function O(){return T.querySelector("h2").textContent=x()?"Сохранить изменения перед выходом?":"Шығар алдында өзгерістерді сақтайсыз ба?",T.querySelector("[value=save]").textContent=x()?"Сохранить и выйти":"Сақтап шығу",T.querySelector("[value=discard]").textContent=x()?"Выйти без сохранения":"Сақтамай шығу",T.querySelector("[value=cancel]").textContent=i("Бас тарту"),T.returnValue="cancel",new Promise(l=>{T.addEventListener("close",()=>l(T.returnValue),{once:!0}),T.showModal()})}async function M(l){if(!(L||g)){L=!0;try{if(b()){let m=await O();if(m==="save"){if(me()!==ue&&!await H(!1))return;if(C()&&!await u()){document.getElementById("setting-security").open=!0;return}if(b())return;R(i("Өзгерістер сақталды.")),w.inert=!0,await new Promise(p=>setTimeout(p,850))}else if(m!=="discard")return}await l()}finally{w.inert=!1,L=!1}}}w.querySelector('[data-close="generator-modal"]').onclick=()=>M(F),w.addEventListener("click",l=>{t==="admin"&&l.target===w&&M(F)}),I.onclick=()=>M(d),document.addEventListener("click",()=>{A=0},!0),w.addEventListener("input",()=>{g||(document.getElementById("publish-status").textContent="")}),window.addEventListener("beforeunload",l=>{b()&&(l.preventDefault(),l.returnValue=!0)}),Re(()=>{let l=document.querySelector("dialog[open]");if(l)return l.dispatchEvent(new Event("cancel",{cancelable:!0}))&&l.close("cancel"),!0;if(g||L)return!0;if(E()){let p=w.querySelector(".setting[open] details[open], .setting[open] #legacy-menu-text[open]")||w.querySelector(".setting[open]");if(p)return p.open=!1,p.querySelector("summary").focus({preventScroll:!0}),p.querySelector("summary").scrollIntoView({block:"nearest"}),!0;if(b())return M(t==="admin"?F:d),!0}if(E()&&Date.now()<A)return A=0,M(t==="admin"?F:d),!0;A=Date.now()+2400;let m=x()?"Нажмите «Назад» ещё раз, чтобы выйти":"Шығу үшін «Артқа» батырмасын тағы бір рет басыңыз";return R((E()&&Ee?i("Өзгерістер сақталды.")+" ":"")+m),E()}),B.addEventListener("click",()=>H(!1)),S.addEventListener("click",()=>H(!0)),document.getElementById("copy-nfc-url-btn").addEventListener("click",function(){ee(document.getElementById("generated-url-output").value,()=>{this.textContent=i("Сілтеме көшірілді! ✓"),setTimeout(()=>{this.textContent=i("🔗 NFC сілтемені көшіру")},2200)})})}function Bt(e){return new Promise((t,n)=>{let o=document.createElement("script");o.async=!1,o.src=`https://www.gstatic.com/firebasejs/10.12.2/firebase-${e}-compat.js`,o.onload=t,o.onerror=n,document.head.appendChild(o)})}function Dn(e){let t=Promise.all(["app","auth","firestore"].map(Bt)).then(je).catch(()=>!1);document.getElementById("cloud-status").insertAdjacentHTML("afterend",Fe),Le(),Y(c.userTheme,c.config.accent),at(t);initPasswordVisibility(i);let o=document.getElementById("generator-modal").querySelectorAll(".setting");for(let s of o)s.addEventListener("toggle",()=>{if(s.open){for(let a of o)a!==s&&(a.open=!1);s.contains(document.activeElement)&&document.activeElement.tagName!=="SUMMARY"||s.querySelector("summary").scrollIntoView({block:"start"})}});t.then(s=>{if(s)return;let a=document.getElementById("pin-error-msg");a.textContent=i("Кіру бетін жүктеу мүмкін болмады. Бетті жаңартып көріңіз."),a.classList.remove("hidden")})}export{Dn as mount};
