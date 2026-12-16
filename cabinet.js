function Ce(e){let t=document.getElementById("pin-code-input"),n=document.getElementById("password-visibility"),o=i=>{t.type=i?"text":"password",n.setAttribute("aria-pressed",String(i)),n.setAttribute("aria-label",e(i?"Құпиясөзді жасыру":"Құпиясөзді көрсету"))};n.addEventListener("click",()=>o(t.type==="password")),document.getElementById("pin-verify-form").addEventListener("submit",()=>o(!1),!0),o(!1)}var ie={LANG:"smart_nfc_user_lang_v1",THEME:"smart_nfc_user_theme_v1"};function ut(){return window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}function Se(){try{let e=localStorage.getItem(ie.THEME);if(e==="light"||e==="dark")return e}catch{}return ut()}function Le(){try{let e=localStorage.getItem(ie.LANG);if(e==="ru"||e==="kk")return e}catch{}return"kk"}var mt="smart-nfc-astana",Te={apiKey:"AIzaSyDXUE7e8mYd9lr0aqq-RAzBalNQNQAEPLc",authDomain:"smart-nfc-astana.firebaseapp.com",projectId:mt,storageBucket:"smart-nfc-astana.firebasestorage.app",messagingSenderId:"637001751172",appId:"1:637001751172:web:aa655ef80541bf763a00d1",measurementId:"G-10BNRL6WMZ"},z="nfc_universal_active_v3",J={type:"restaurant",theme:"dark",accent:"#D4AF37",logo:"",name:"QAZAQ COFFEE & KITCHEN",subtitle:"Кофехана & Мейрамхана • Астана",gisUrl:"https://2gis.kz/astana",whatsapp:"",bonusText:"2GIS-те 5 жұлдыз қойып, экранды көрсетіңіз — тегін кофе немесе 10% жеңілдік алыңыз!",menuUrl:"",wifiName:"",wifiPass:"",instagramUrl:"https://www.instagram.com/"};function ee(){let e=new URLSearchParams(window.location.search);return e.has("id")||e.has("cfg")?null:e.has("owner")?"owner":"admin"}function O(){let e=new URLSearchParams(window.location.search),t=ee()==="owner"?e.get("owner"):e.get("id");return t===null?"default":/^[a-z0-9_-]+$/i.test(t)?t.toLowerCase():null}function Y(e,t=!1){let n=new URL(window.location.href);return n.search="",n.hash="",n.searchParams.set(t?"owner":"id",e),n.href}var _={showBonus:!0,showRating:!0,showMenu:!0,showWifi:!0,showInstagram:!0,showTikTok:!0,showWhatsapp:!0};function Ae(e){c.lang=e==="ru"?"ru":"kk";try{localStorage.setItem(ie.LANG,c.lang)}catch{}}var c={config:{...J,blocks:{..._}},lang:Le(),userTheme:Se(),selectedRating:0,selectedFeedbackTags:new Set,editorRole:null,uploadedDataUrlLogo:""};function ae(e){return{..._,...e&&typeof e=="object"?e:{}}}function pt(e){return typeof e!="number"?{..._}:{showBonus:!!(e&1),showRating:!!(e&2),showMenu:!!(e&4),showWifi:!!(e&8),showInstagram:!!(e&16),showWhatsapp:!!(e&32)}}function gt(e){return!e||typeof e!="object"?{}:"n"in e||"t"in e?{type:e.t==="d"?"detailing":"restaurant",theme:e.m==="l"?"light":"dark",accent:e.a||J.accent,logo:e.l||"",name:e.n||J.name,subtitle:e.s||"",gisUrl:e.g||J.gisUrl,whatsapp:e.w||"",bonusText:e.b||"",menuUrl:e.u||"",wifiName:e.wn||"",wifiPass:e.wp||"",instagramUrl:e.i||"",blocks:"k"in e?pt(e.k):{..._}}:{...e,blocks:ae(e.blocks)}}function ft(e){let t=e.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";let n=atob(t),o=new Uint8Array(n.length);for(let i=0;i<n.length;i++)o[i]=n.charCodeAt(i);return gt(JSON.parse(new TextDecoder().decode(o)))}function Fe(e,t){let n=e==="default"?t:{accent:t.accent};try{localStorage.setItem(`${z}_${e}`,JSON.stringify(n))}catch{}}function Re(){let e=O();try{let n=localStorage.getItem(`${z}_${e}`)||(e==="default"?localStorage.getItem(z):null);if(n){let o=JSON.parse(n);c.config=se(o);return}}catch(n){console.warn("localStorage оқу қатесі:",n)}let t=new URLSearchParams(window.location.search).get("cfg");if(t)try{let n=ft(t);c.config=se(n)}catch(n){console.error("URL cfg декодтау қатесі:",n)}}function se(e){return{...J,...e,blocks:ae(e.blocks)}}var re={"📷 Камерамен түсіру":"📷 Снять на камеру","Құпиясөзді көрсету":"Показать пароль","Құпиясөзді жасыру":"Скрыть пароль",Клиенттер:"Клиенты",Шығу:"Выйти","Жаңа клиент қосу":"Добавить клиента","Мекемені іздеу":"Поиск заведения","Мекеме атауы":"Название заведения","Мекеме түрі":"Тип заведения","Санаты / қаласы":"Категория / город","2GIS сілтемесі":"Ссылка на 2GIS","Бас тарту":"Отмена",Сақтау:"Сохранить","Құпиясөзді өзгерту":"Сменить пароль","Қазіргі құпиясөз":"Текущий пароль","Жаңа құпиясөз":"Новый пароль","Жаңа құпиясөзді қайталау":"Повторите новый пароль","Жеке кабинетке кіру":"Вход в кабинет","Email, құпиясөз және осы мекемеге кіру рұқсатын тексеріңіз.":"Проверьте почту, пароль и права доступа к этому заведению.",Ашу:"Открыть","Бизнес баптаулары":"Настройки бизнеса","Әмбебап стиль, логотип және NFC сілтеме":"Стиль, логотип и ссылка NFC","🔒 Шығу":"🔒 Выйти","Мекеме туралы":"О заведении","Атауы, санаты, мекенжайы":"Название, категория, адрес","Мекеме атауы *":"Название заведения *","Санаты / Қаласы":"Категория / город","Мекеме туралы қосымша ақпарат":"Дополнительная информация","Тек толтырылған жолдар қонақ бетінде көрінеді.":"Гости увидят только заполненные поля.",Мекенжай:"Адрес","Жұмыс уақыты":"Часы работы","Қосымша мәтін":"Дополнительный текст","Дизайн және логотип":"Дизайн и логотип","Тақырып, түс және сурет":"Тема, цвет и изображение","🎨 Дизайн және бренд түсі":"🎨 Тема и цвет бренда","🌙 Қараңғы":"🌙 Тёмная","☀️ Ашық":"☀️ Светлая","Басқа:":"Другой","🖼️ Компания логотипі":"🖼️ Логотип компании","Өшіру (Монограмма)":"Заменить инициалами","📁 Құрылғыдан сурет жүктеу":"📁 Загрузить с устройства","2GIS және бонус":"2GIS и бонус","Сілтеме және сыйлық мәтіні":"Ссылка и описание подарка","2GIS сілтемесі *":"Ссылка на 2GIS *","Сыйлық / Бонус баннері":"Подарок / Бонус","Мәзір және баға":"Меню и цены","Санаттар, бағалар, суреттер":"Категории, цены, фото","Мәзір / Прайс":"Меню / Цены","+ Санат қосу":"+ Категория","Тізімді сақтау":"Сохранить список","Санат атауы":"Название категории","+ Тағам қосу":"+ Добавить блюдо","Санатты алып тастау":"Удалить категорию","Тағам атауы":"Название блюда",Бағасы:"Цена","Мәзірді мәтінмен жазу":"Меню текстом","Мәзір сілтемесі":"Ссылка на меню","Мәзір суреттері (5-ке дейін)":"Фото меню (до 5)","Байланыс және желілер":"Контакты и соцсети","WhatsApp нөмірі (77...) *":"Номер WhatsApp (77...) *","Instagram сілтемесі":"Ссылка на Instagram","TikTok сілтемесі":"Ссылка на TikTok","Желі атауы мен құпиясөзі":"Название сети и пароль","Wi-Fi атауы":"Название сети Wi-Fi","Wi-Fi құпиясөзі":"Пароль Wi-Fi","Басты бет блоктары":"Блоки главной страницы","Блоктарды қосу немесе өшіру":"Показать или скрыть блоки","🎁 Бонус баннері":"🎁 Баннер бонуса","⭐ 2GIS / Бағалау":"⭐ 2GIS / Оценка","📋 Мәзір / Прайс":"📋 Меню / Цены",Қауіпсіздік:"Безопасность","Мекеме ID және кіру баптаулары":"ID заведения и доступ","Мекеме иесінің Firebase UID мәні":"Firebase UID владельца","Рұқсатты алып тастау үшін өрісті бос қалдырып, сақтаңыз.":"Чтобы отозвать доступ, очистите поле и сохраните.","Иесінің рұқсатын сақтау":"Сохранить доступ владельца","Алдыңғы нұсқаны жүктеу":"Загрузить предыдущую версию","🔗 Дайын NFC-сілтеме:":"🔗 Ссылка NFC","0 байт":"0 байт","🔗 NFC сілтемені көшіру":"🔗 Копировать ссылку NFC","Сақтау және NFC сілтемесін жасау":"Сохранить и создать ссылку NFC","Атауы, мекенжайы немесе ID":"Название, адрес или ID","Қонақ бетіне қайту":"Вернуться на страницу гостя",Құпиясөз:"Пароль","Логотип суретінің URL сілтемесі (https://...)":"Ссылка на логотип (https://...)","Мысалы, Сусындар":"Например, напитки","Жолды алып тастау":"Удалить строку","Мысалы: Латте — 1 500 ₸":"Например, латте — 1 500 ₸","МЕКЕМЕ АТАУЫ":"НАЗВАНИЕ ЗАВЕДЕНИЯ","Мекеме өшіріліп жатыр…":"Удаляем заведение…","Мекеме өшірілді.":"Заведение удалено.","Өшіруге рұқсат жоқ. Firestore ережелерін жаңартыңыз.":"Нет прав на удаление. Обновите правила Firestore.","Мекемені өшіру мүмкін болмады.":"Не удалось удалить заведение.","Рұқсат жүктеліп жатыр…":"Загружаем права доступа…","Рұқсатты жүктеу мүмкін болмады.":"Не удалось загрузить права доступа.","Мекеме жүктеліп жатыр…":"Загружаем заведение…","Мекемені жүктеу мүмкін болмады.":"Не удалось загрузить заведение.","Мекеме баптаулары":"Настройки заведения","Мекеме иесінің кабинеті":"Кабинет владельца","Сақтау және NFC сілтемесін көрсету":"Сохранить и показать ссылку NFC","Өзгерістерді сақтау":"Сохранить изменения","Алдыңғы нұсқаны ашасыз ба? Сақталмаған өзгерістер ауыстырылады.":"Открыть предыдущую версию? Несохранённые изменения будут заменены.","Алдыңғы нұсқа әлі жоқ.":"Предыдущей версии пока нет.","Алдыңғы нұсқа ашылды. Тексеріп, сақтаңыз.":"Предыдущая версия открыта. Проверьте её и сохраните.","Нұсқа жүктелмеді. Қайталап көріңіз.":"Не удалось загрузить версию. Попробуйте ещё раз.","Бас әкімшіге кіру":"Вход для администратора","Мекеме иесінің кабинетіне кіру":"Вход для владельца","Аккаунттан шығу сәтсіз аяқталды.":"Не удалось выйти из аккаунта.","Рұқсат сақталып жатыр…":"Сохраняем права доступа…","Иесінің рұқсаты сақталды.":"Доступ владельца сохранён.","Иесінің рұқсаты алынды.":"Доступ владельца отозван.","Рұқсатты сақтау мүмкін болмады.":"Не удалось сохранить права доступа.","Логотип жүктелді ✓":"Логотип загружен ✓","Логотип өшірілді":"Логотип удалён","Барлығы 5 суретке дейін қосуға болады.":"Можно добавить до 5 изображений.","Суреттер өңделіп жатыр…":"Обрабатываем изображения…","Суреттер қосылды. Өзгерістерді сақтаңыз.":"Изображения добавлены. Сохраните изменения.","Сурет ашылмады. 20 МБ-тан кіші JPG, PNG немесе WebP файлын қолданыңыз.":"Не удалось открыть фото. Выберите JPG, PNG или WebP до 20 МБ.","https:// арқылы басталатын TikTok сілтемесін енгізіңіз.":"Введите ссылку TikTok, начинающуюся с https://","Профиль жүктелмеді. NFC сілтемесін қайта ашыңыз немесе жаңа мекеме жасаңыз.":"Профиль не загружен. Откройте ссылку NFC заново или создайте заведение.","Интернет жоқ. Өзгерістер сақталмады. Байланыс қосылғанда қайта басыңыз.":"Нет интернета. Изменения не сохранены. Повторите после подключения.","Firestore-ға сақталып жатыр…":"Сохраняем в Firestore…","Өзгерістер сақталды.":"Изменения сохранены.","Firestore сақтау қатесі:":"Ошибка записи в Firestore","Деректер басқа терезеде өзгерді. Мәтінді көшіріп, кабинетті қайта ашыңыз.":"Данные изменены в другом окне. Скопируйте текст и откройте кабинет заново.","Жазуға рұқсат берілмеді. Аккаунттың осы мекемеге рұқсатын тексеріңіз.":"Нет прав на запись. Проверьте доступ аккаунта к заведению.","Сақтау сәтсіз аяқталды. Байланысты тексеріп, қайталаңыз.":"Не удалось сохранить. Проверьте подключение и повторите.","Сілтеме көшірілді! ✓":"Ссылка скопирована! ✓","Клиенттер әлі қосылмаған.":"Клиентов пока нет.","Сайт тоқтатылған":"Сайт приостановлен","Толық ID":"Полный ID","ID көшіру":"Копировать ID","NFC сілтемесі":"Ссылка NFC","Сайтты қайта қосу":"Возобновить работу сайта","Сайтты уақытша тоқтату":"Приостановить сайт","Қонақтарға сайтты қайта ашасыз ба?":"Снова открыть сайт для гостей?","Қонақтар үшін сайтты уақытша тоқтатасыз ба?":"Временно закрыть сайт для гостей?","Сайт қайта қосылды.":"Сайт снова доступен.","Сайт уақытша тоқтатылды.":"Сайт временно отключён.","Сайт күйін өзгерту мүмкін болмады. Байланыс пен рұқсатты тексеріңіз.":"Не удалось изменить статус сайта. Проверьте подключение и доступ.",Өшіру:"Удалить","Мекеме атауын жазыңыз.":"Введите название заведения.","Сақталып жатыр…":"Сохраняем…","Мекемені сақтау мүмкін болмады.":"Не удалось сохранить заведение.","Клиенттер жүктеліп жатыр…":"Загружаем клиентов…","Клиенттер тізімі жүктелмеді.":"Не удалось загрузить список клиентов.","Жаңа құпиясөздер сәйкес келмейді.":"Новые пароли не совпадают.","Құпиясөз өзгертілді.":"Пароль изменён.","Қазіргі құпиясөзді тексеріңіз.":"Проверьте текущий пароль.","Құпиясөзді өзгерту мүмкін болмады.":"Не удалось сменить пароль.","Кіру бетін жүктеу мүмкін болмады. Бетті жаңартып көріңіз.":"Не удалось загрузить страницу входа. Обновите страницу.","Жаңа санат":"Новая категория","Санатты ішіндегі барлық жазбамен бірге өшіресіз бе?":"Удалить категорию вместе со всеми записями?","Атауын жазыңыз.":"Введите название.","Бағаны теңгемен, бүтін санмен жазыңыз.":"Введите цену в тенге целым числом.","Санат атауын жазыңыз.":"Введите название категории.","Тізім тым үлкен. Кейбір атауларды қысқартып немесе жолдарды азайтып көріңіз.":"Слишком большой список. Сократите названия или удалите часть строк.","Мейрамхана / Кафе":"Ресторан / Кафе","Автожуу / Детейлинг":"Автомойка / Детейлинг",Қонақүй:"Гостиница","Сұлулық салоны / Барбершоп":"Салон красоты / Барбершоп",Дүкен:"Магазин","Фитнес жаттықтырушысы / Спорт орталығы":"Фитнес-тренер / Спортивный центр","Клиника / Стоматология":"Клиника / Стоматология","Әмбебап / Басқа сала":"Другое"},w=()=>c.lang==="ru";function s(e){return w()&&Object.hasOwn(re,e)?re[e]:e}function Ue(e){let t=new Map(Object.entries(re).map(([i,a])=>[a,i]));function n(i){let a=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(;a.nextNode();){let r=a.currentNode;if(r.parentElement?.closest("style,textarea,#editor-subtitle,#dashboard-clients,#editing-business-id,.menu-category-summary,#setting-menu > summary"))continue;let d=r.data.trim().replace(/\s+/g," "),p=t.get(d)||d;Object.hasOwn(re,p)&&(r.data=r.data.replace(r.data.trim(),s(p)))}for(let r of i.querySelectorAll("[placeholder],[aria-label]"))for(let d of["placeholder","aria-label"]){let p=r.getAttribute(d);p&&r.setAttribute(d,s(t.get(p)||p))}for(let r of i.querySelectorAll("template"))n(r.content)}function o(){document.documentElement.lang=c.lang;for(let i of document.querySelectorAll(".editor-language button"))i.setAttribute("aria-pressed",String(i.dataset.lang===c.lang));n(document.querySelector("main")),e()}for(let i of document.querySelectorAll(".editor-language button"))i.onclick=()=>{Ae(i.dataset.lang),o()};o()}var Me=`<style>#generator-modal>.bento-card{padding:14px;max-height:96dvh;background:var(--shell-bg)}#editor-subtitle{font-size:14px;overflow-wrap:anywhere}#lock-admin-btn{white-space:nowrap;min-height:40px}.settings-list{display:flex;flex-direction:column;gap:9px;min-height:0;overscroll-behavior:contain}.settings-group{flex:none;background:var(--card-bg);border:1px solid var(--card-border);border-radius:20px}.setting+.setting{border-top:1px solid var(--card-border)}.setting>summary{display:flex;align-items:center;gap:12px;list-style:none;cursor:pointer;padding:12px 15px;font-size:15px;line-height:1.4;border-radius:16px}.setting>summary::-webkit-details-marker{display:none}.setting>summary:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}.setting>summary>svg{flex:none;width:22px;height:22px;fill:none;stroke:var(--text-muted);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.setting>summary small{display:block;font-size:12px;color:var(--text-secondary);font-weight:400}.setting>summary:after{content:"";margin-left:auto;width:9px;height:9px;flex:none;border:solid var(--text-muted);border-width:0 2px 2px 0;transform:rotate(-45deg)}.setting[open]>summary:after{transform:rotate(45deg);border-color:var(--accent)}.setting[open]>summary>svg{stroke:var(--accent)}.setting[open]>summary{background:var(--accent-soft);margin-bottom:12px}#generated-link-box{flex:none}.setting-body{padding:0 10px 12px;overflow-wrap:anywhere}.setting-body fieldset,.setting-body input,.setting-body select,.setting-body textarea{min-width:0;max-width:100%}.setting-body input:not([type=checkbox],[type=color]),.setting-body select,.setting-body textarea{font-size:16px}.setting-body label{font-size:13px}#setting-brand .flex,#accent-swatches{flex-wrap:wrap;row-gap:8px}#setting-blocks .grid{grid-template-columns:1fr}#setting-blocks label{justify-content:space-between;flex-direction:row-reverse;min-height:46px;font-size:14px;font-weight:600}#setting-blocks input{appearance:none;width:42px;height:25px;border-radius:24px;background:#89919d;cursor:pointer;padding:3px}#setting-blocks input:before{display:block;content:"";width:19px;height:19px;background:#fff;border-radius:50%}#setting-blocks input:checked{background:#198443}#setting-blocks input:checked:before{transform:translate(17px)}#publish-status:not(:empty){padding:6px}#apply-and-generate-btn{font-size:14px;flex:none}@media(max-width:380px){#setting-wifi .grid{grid-template-columns:1fr}}@media(max-width:639px){#generator-modal>.bento-card{width:100%;max-width:none;height:100%;max-height:100%;border:0;border-radius:0;padding-top:max(14px,env(safe-area-inset-top));padding-bottom:max(14px,env(safe-area-inset-bottom))}.settings-list{flex:1}.setting>summary{padding-block:clamp(12px,calc(6dvh - 29px),21px)}.settings-list:has(.setting[open]) .setting>summary{padding-block:12px}}#setting-menu>summary strong{min-width:0}#setting-menu>summary small{line-height:1.35}#legacy-menu-text summary{cursor:pointer;font-weight:600;padding:10px 0}.editor-language{display:inline-flex;border:1px solid var(--card-border);border-radius:20px;padding:2px;background:var(--card-bg);flex:none}.editor-language button,#admin-dashboard .editor-language button{background:transparent;color:var(--text-secondary);font-weight:700;font-size:12px;border:0;border-radius:18px;min-height:34px;padding:0 9px}.editor-language [aria-pressed=true],#admin-dashboard .editor-language [aria-pressed=true]{background:var(--accent);color:var(--accent-contrast)}#pin-security-modal .editor-language{margin:0 auto 12px}#generator-modal .bento-card>:first-child,.dashboard-header{flex-wrap:wrap;gap:6px}#generator-modal .bento-card>:first-child>:last-child{margin-left:auto}#exit-dialog form{display:grid;gap:10px}#exit-dialog button{min-height:44px}#exit-dialog [value=discard]{color:#dc4545}#exit-dialog h2{line-height:1.35}#editor-title{line-height:1.3}.password-field{position:relative}.password-field input{padding-right:3.25rem}#password-visibility{position:absolute;right:0;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:48px;height:44px;background:transparent;border:0;color:var(--text-secondary);cursor:pointer;border-radius:12px}#password-visibility:focus-visible{outline:2px solid var(--accent);outline-offset:-4px}#password-visibility[aria-pressed=false] .eye-slash{display:none}.camera-upload{display:block;padding:10px 12px;text-align:center;border:1px dashed var(--accent-border);border-radius:12px;color:var(--accent);cursor:pointer;font-size:14px;font-weight:600}.camera-upload:focus-within{outline:2px solid var(--accent)}
</style><section id="admin-dashboard" hidden aria-labelledby="dashboard-title">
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
<label class="camera-upload">📷 Камерамен түсіру
<input type="file" id="inp-logo-camera" accept="image/*" capture="environment" class="hidden">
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
<label class="camera-upload">📷 Камерамен түсіру
<input type="file" id="inp-menu-camera" accept="image/*" capture="environment" class="hidden">
</label>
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
`;function Ne(e){let t;function n(){clearTimeout(t),history.state?.nfcGuard||history.pushState({nfcGuard:!0},"")}n(),document.addEventListener("click",o=>{o.isTrusted&&n()},!0),document.addEventListener("keydown",n,!0),window.addEventListener("pagehide",()=>clearTimeout(t)),window.addEventListener("pageshow",o=>{o.persisted&&n()}),window.addEventListener("popstate",o=>{o.state?.nfcGuard||(e()?n():t=setTimeout(n,2400))})}var be={restaurant:["🍽️","Мәзір және баға","Тағамдар мен сусындар","Меню и цены","Блюда и напитки"],detailing:["🚘","Қызметтер мен бағалар","Автожуу және күтім түрлері","Услуги и цены","Мойка и уход за авто"],hotel:["🛏️","Бөлмелер мен бағалар","Бөлме түрлері және тұру шарттары","Номера и цены","Типы номеров и условия проживания"],beauty:["✂️","Қызметтер мен бағалар","Қызмет түрлері мен портфолио","Услуги и цены","Виды услуг и портфолио"],retail:["🛍️","Тауарлар каталогы","Тауарлар мен бағалар","Каталог товаров","Ассортимент и цены"],fitness:["🏋️","Жаттығу кестесі","Жаттығулар, бағалар және портфолио","Расписание тренировок","Занятия, цены и портфолио"],clinic:["🩺","Қабылдау және бағалар","Дәрігерлер мен қызметтер","Приём и цены","Специалисты и услуги"],universal:["📋","Қызметтер мен бағалар","Ұсыныстар мен ақпарат","Услуги и цены","Предложения и информация"]};function he(e,t="kk"){let[n,o,i,a,r]=Object.hasOwn(be,e)?be[e]:be.universal;return t==="ru"?{icon:n,title:a,description:r}:{icon:n,title:o,description:i}}var ht={restaurant:["Тағам","Сусындар","Мәзір мәтіні","Латте — 1 500 ₸","Мәзір"],detailing:["Қызмет","Кешенді жуу","Қызмет сипаттамасы","Ішкі және сыртқы тазалау — 60 минут","Жұмыс үлгілері"],hotel:["Бөлме","Екі кісілік бөлмелер","Тұру шарттары","Кіру 14:00, шығу 12:00. Баға бір тәулікке берілген.","Бөлмелер"],beauty:["Қызмет","Шаш қию","Қызметтер туралы","Шеберді алдын ала таңдауға болады.","Портфолио"],retail:["Тауар","Аяқ киім","Тауарлар мен жеткізу","Қала ішінде жеткіземіз.","Тауарлар"],fitness:["Жаттығу","Жеке жаттығулар","Жаттығу кестесі","Дүйсенбі, сәрсенбі — 18:00, жұма — 19:00","Портфолио"],clinic:["Қызмет","Дәрігер қабылдауы","Қабылдау кестесі","Терапевт — дүйсенбі мен жұма, 09:00–13:00","Клиника"],universal:["Қызмет","Негізгі қызметтер","Қосымша ақпарат","Қызмет көрсету шарттарын жазыңыз","Қызметтер"]},yt={restaurant:["Блюдо","Напитки","Текст меню","Латте — 1 500 ₸","Меню"],detailing:["Услуга","Комплексная мойка","Описание услуг","Мойка кузова и салона — 60 минут","Примеры работ"],hotel:["Номер","Двухместные номера","Условия проживания","Заезд в 14:00, выезд в 12:00. Цена за сутки.","Номера"],beauty:["Услуга","Стрижки","Об услугах","Можно заранее выбрать мастера.","Портфолио"],retail:["Товар","Обувь","Товары и доставка","Доставляем по городу.","Товары"],fitness:["Тренировка","Персональные тренировки","Расписание тренировок","Пн, ср — 18:00, пт — 19:00","Портфолио"],clinic:["Услуга","Приём врача","График приёма","Терапевт — пн и пт, 09:00–13:00","Клиника"],universal:["Услуга","Основные услуги","Дополнительная информация","Опишите условия оказания услуг","Услуги"]};function le(e){let{title:t,description:n,icon:o}=he(e,w()?"ru":"kk"),i=w()?yt:ht,[a,r,d,p,b]=Object.hasOwn(i,e)?i[e]:i.universal,f=E=>document.getElementById(E),y=f("setting-menu");y.querySelector("summary strong").firstChild.textContent=t,y.querySelector("summary small").textContent=n,y.querySelector("legend").textContent=e==="fitness"?w()?"Тренировки и цены":"Жаттығулар мен бағалар":t,f("blk-menu").nextElementSibling.textContent=o+" "+t,f("legacy-menu-text").querySelector("summary").textContent=d,f("inp-menu-text").placeholder=p,f("inp-menu-text").setAttribute("aria-label",d),y.querySelector('[for="inp-menu-url"]').textContent=b+(w()?" · ссылка":" · сілтеме"),y.querySelector('[for="inp-menu-images"]').textContent=b+(w()?" · фото (до 5)":" · суреттер (5-ке дейін)");for(let E of[y,f("menu-category-template").content,f("menu-dish-template").content]){for(let k of E.querySelectorAll(".category-name"))k.placeholder=(w()?"Например, ":"Мысалы, ")+r;for(let k of E.querySelectorAll(".add-dish"))k.textContent=w()?"+ "+a:"+ "+a+" қосу";for(let k of E.querySelectorAll(".dish-name"))k.parentElement.firstChild.textContent=w()?a:a+" атауы"}}function Pe(e){try{let t=new URL(e);return["http:","https:"].includes(t.protocol)&&!t.username&&!t.password?t.href:""}catch{return""}}function ye(e){let t=Pe(e);if(!t)return"";let n=new URL(t);return n.protocol==="https:"&&/(^|\.)tiktok\.com$/.test(n.hostname)?t:""}function xe(e){if(typeof e!="string"||!e||e.length>6e4)return[];try{let t=JSON.parse(e);return Array.isArray(t)?t.flatMap(n=>{if(typeof n?.name!="string"||!n.name.trim()||!Array.isArray(n.items))return[];let o=n.items.filter(i=>typeof i?.name=="string"&&i.name.trim()&&Number.isSafeInteger(i.price)&&i.price>=0&&i.price<=999999999);return o.length?[{name:n.name,items:o}]:[]}):[]}catch{return[]}}var we=5,De=9e5,W=e=>typeof e=="string"&&/^menu-[a-f0-9]{32}$/.test(e),ve=e=>typeof e=="string"&&e.length<=De&&qe.test(e),qe=/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i;function D(e){return Array.isArray(e)?e.slice(0,we).filter(t=>W(t)||ve(t)):[]}async function $e(e){if(e.size>20*1024*1024||!e.type.startsWith("image/"))throw new Error("unsupported-image");let t=URL.createObjectURL(e);try{let n=new Image;n.src=t,await n.decode();let o=document.createElement("canvas"),i=o.getContext("2d");for(let a of[3600,3200,2800,2400,2e3,1600,1200]){let r=Math.min(1,a/Math.max(n.width,n.height));o.width=Math.max(1,Math.round(n.width*r)),o.height=Math.max(1,Math.round(n.height*r)),i.fillStyle="#fff",i.fillRect(0,0,o.width,o.height),i.drawImage(n,0,0,o.width,o.height);for(let d of[.93,.88,.82,.76]){let p=o.toDataURL("image/jpeg",d);if(p.length<=De&&qe.test(p))return p}}throw new Error("compressed-image-too-large")}finally{URL.revokeObjectURL(t)}}var te=()=>document.getElementById("menu-categories");function _e(e){return document.getElementById(e).content.firstElementChild.cloneNode(!0)}function Oe(e,t){let n=_e("menu-dish-template"),o=n.querySelector(".dish-name");return o.value=t?.name||"",n.querySelector(".dish-price").value=t?.price??"",n.querySelector(".delete-dish").onclick=()=>n.remove(),e.append(n),o}function We(e){let t=_e("menu-category-template"),n=t.querySelector(".category-name"),o=t.querySelector(".menu-dishes");n.value=e?.name||"";let i=t.querySelector("summary");function a(){i.textContent=n.value.trim()||s("Жаңа санат")}a(),n.addEventListener("input",a),t.querySelector(".add-dish").onclick=()=>Oe(o).focus(),t.querySelector(".delete-category").onclick=()=>{if(![...o.querySelectorAll(".dish-price, .dish-name")].some(r=>r.value.trim())){t.remove();return}confirm(s("Санатты ішіндегі барлық жазбамен бірге өшіресіз бе?"))&&t.remove()};for(let r of e?.items||[{}])Oe(o,r);return te().append(t),n}function Ge(){document.getElementById("add-menu-category").onclick=()=>{let e=We();e.closest("details").open=!0,e.focus()},te().addEventListener("input",e=>{e.target.matches(".dish-name, .dish-price")&&e.target.value.trim()&&(document.getElementById("blk-menu").checked=!0)})}function He(e){te().replaceChildren();for(let t of e)We(t)}function je(){for(let e of te().children)e.open=!1}function Ve(){let e=[];for(let n of te().children){let o=n.querySelector(".category-name"),i=[];for(let a of n.querySelector(".menu-dishes").children){let r=a.querySelector(".dish-name"),d=a.querySelector(".dish-price");if(!(!r.value.trim()&&!d.value.trim())){if(!r.value.trim())return{input:r,error:s("Атауын жазыңыз.")};if(!/^\d{1,9}$/.test(d.value.trim()))return{input:d,error:s("Бағаны теңгемен, бүтін санмен жазыңыз.")};i.push({name:r.value.trim(),price:Number(d.value.trim())})}}if(i.length){if(!o.value.trim())return{input:o,error:s("Санат атауын жазыңыз.")};e.push({name:o.value.trim(),items:i})}}let t=e.length?JSON.stringify(e):"";return new TextEncoder().encode(t).length>6e4?{error:s("Тізім тым үлкен. Кейбір атауларды қысқартып немесе жолдарды азайтып көріңіз.")}:{value:t}}var ne={restaurant:{label:"Мейрамхана / Кафе",accent:"#D4AF37"},detailing:{label:"Автожуу / Детейлинг",accent:"#2563EB"},hotel:{label:"Қонақүй",accent:"#8B5A3C"},beauty:{label:"Сұлулық салоны / Барбершоп",accent:"#A43B71"},retail:{label:"Дүкен",accent:"#227553"},fitness:{label:"Фитнес жаттықтырушысы / Спорт орталығы",accent:"#235FAC"},clinic:{label:"Клиника / Стоматология",accent:"#137977"},universal:{label:"Әмбебап / Басқа сала",accent:"#52637E"}};function de(e){e.replaceChildren(...Object.entries(ne).map(([t,n])=>new Option(s(n.label),t)))}var h=null;function ze(e,t){return!h||c.editorRole!=="admin"?null:h.collection("businesses").onSnapshot({includeMetadataChanges:!0},n=>{if(n.metadata.fromCache||c.editorRole!=="admin")return;let o=n.docs.map(i=>{let{name:a,subtitle:r,address:d,sitePaused:p}=i.data();return{companyId:i.id,name:a||i.id,subtitle:r,address:d,sitePaused:p===!0}}).sort((i,a)=>i.name.localeCompare(a.name));e(o)},t)}function Je(){if(!window.firebase)return!1;try{return firebase.apps.length||firebase.initializeApp(Te),h=firebase.firestore(),!0}catch(e){return console.error("Firebase:",e.code),!1}}async function Ye(e,t){if(!h)throw new Error("firebase-unavailable");let n=firebase.auth();await n.setPersistence(firebase.auth.Auth.Persistence.NONE);let{user:o}=await n.signInWithEmailAndPassword(e,t);try{let i=ee();if(i==="admin"){if(!(await h.collection("admins").doc(o.uid).get({source:"server"})).exists)throw new Error("admin-required");return"admin"}let a=O();if(i!=="owner"||!a)throw new Error("owner-required");if((await h.collection("businessOwners").doc(a).get({source:"server"})).data()?.uid!==o.uid)throw new Error("owner-required");return"owner"}catch(i){throw await ce(),i}}async function ce(){h&&await firebase.auth().signOut()}async function Ee(e){let t=await h.collection("businesses").doc(e).get({source:"server"});return t.exists?se(t.data()):null}async function Qe(e){return(await h.collection("businessOwners").doc(e).get({source:"server"})).data()?.uid||""}async function Ze(e,t){if(c.editorRole!=="admin")throw new Error("admin-required");let n=h.collection("businessOwners").doc(e);t?await n.set({uid:t}):await n.delete()}async function Ke(e,t){if(c.editorRole!=="admin")throw new Error("admin-required");await h.collection("businesses").doc(e).update({sitePaused:t})}function Xe(e){return h.collection("previousProfiles").doc(e).get({source:"server"})}async function et(e,t){if(!W(t))return t;let o=(await h.collection("businesses").doc(e).collection("menuPages").doc(t).get({source:"server"})).data()?.image;if(!ve(o))throw new Error("invalid-menu-image");return o}async function ue(e,t,n=!1,o=0){let i=c.editorRole==="admin"||c.editorRole==="owner"&&!n&&t===O();if(!t||!h||!firebase.auth().currentUser||!i)throw new Error("admin-required");let a=h.collection("businesses").doc(t),r=a.collection("menuPages"),d=[],p=D(e.menuImages).map(f=>{if(W(f))return f;let y="menu-"+Array.from(crypto.getRandomValues(new Uint8Array(16)),E=>E.toString(16).padStart(2,"0")).join("");return d.push({id:y,image:f}),y}),b={...e,menuImages:p,blocks:ae(e.blocks),updatedAt:firebase.firestore.FieldValue.serverTimestamp()};return await h.runTransaction(async f=>{let y=await f.get(a);if(n&&y.exists)throw new Error("id-exists");if(!n&&!y.exists)throw new Error("missing-business");let E=n?null:await f.get(h.collection("previousProfiles").doc(t));for(let{id:k,image:v}of d)f.set(r.doc(k),{image:v});if(n)f.set(a,b);else{if((y.data().version||0)!==o)throw new Error("stale");f.set(h.collection("previousProfiles").doc(t),y.data()),f.set(a,{...b,version:o+1},{merge:!0});let k=new Set([...p,...D(y.data().menuImages)]);for(let v of D(E?.data()?.menuImages))W(v)&&!k.has(v)&&f.delete(r.doc(v))}}),Fe(t,b),p}async function tt(e){if(!h||!e||c.editorRole!=="admin")throw new Error("admin-required");let t=h.collection("businesses").doc(e),n=h.collection("previousProfiles").doc(e),[o,i]=await Promise.all([t.get(),n.get()]),a=new Set([...D(o.data()?.menuImages),...D(i.data()?.menuImages)]),r=h.batch();for(let d of a)W(d)&&r.delete(t.collection("menuPages").doc(d));r.delete(t),r.delete(h.collection("businessOwners").doc(e)),r.delete(h.collection("previousProfiles").doc(e)),await r.commit();try{localStorage.removeItem(`${z}_${e}`)}catch{}}var nt={kk:{bonusBadge:"Арнайы бонус / Сыйлық",rateTitle:"Қызмет көрсетуді бағалаңыз:",rateSub:"Сіздің пікіріңіз бізге күн сайын жақсаруға көмектеседі",pickStar:"Жұлдызшаны таңдаңыз ↑",yourRatingLow:e=>`Сіздің бағаңыз: ${e} ★ (Пікір жазу үшін басыңыз)`,yourRatingHigh:e=>`Керемет! Сіздің бағаңыз: ${e} ★`,modalRatingLow:e=>`Таңдалған баға: ${e} ★`,modalRatingHigh:e=>`Бағаңыз: ${e} ★`,modalReviewTitle:"Қызметті бағалау",modalReviewSub:"Пікіріңіз біз үшін өте маңызды",lowTitle:"Қызметімізді жақсартуға көмектесіңіз",lowSub:"Пікіріңізді WhatsApp арқылы жібере аласыз.",tags:["Қызмет көрсету","Сапа","Тазалық","Күту уақыты"],msgPlaceholder:"Ұсынысыңызды немесе ескертуіңізді осында жазыңыз...",waBtn:"WhatsApp арқылы жіберу",waCardTitle:"WhatsApp",waCardDesc:"Чатты ашу",waGreeting:(e,t)=>`Сәлеметсіз бе! "${e}" мекемесіне кері байланыс${t?` (${t}★)`:""}:`,waCategory:"Санаты",waDefaultMsg:"Қызмет көрсету бойынша ескертуім бар.",copyReview:"Көшіру",gisBtn:"⭐ 2GIS-те пікір қалдыру",gisWebBtn:"Браузерде ашу",copiedBtn:"Көшірілді! ✓",copiedToast:"Көшірілді! ✓",wifiTitle:"Wi-Fi-ға қосылу",wifiSub:e=>`Тегін интернет • ${e}`,wifiNoPass:"Құпиясөзсіз",wifiQrHint:"Камерамен QR-кодты сканерлеңіз немесе құпиясөзді көшіріңіз",wifiSsidLabel:"Желі атауы (Wi-Fi):",wifiPwdLabel:"Құпиясөз:",wifiCopyBtn:"Құпиясөзді көшіру",igTitle:"Instagram парақшамыз",igDesc:"Жаңалықтар, акциялар және фотолар"},ru:{bonusBadge:"Специальный бонус / Подарок",rateTitle:"Оцените наш сервис:",rateSub:"Ваш отзыв помогает нам становиться лучше каждый день",pickStar:"Выберите оценку ↑",yourRatingLow:e=>`Ваша оценка: ${e} ★ (Нажмите, чтобы написать отзыв)`,yourRatingHigh:e=>`Отлично! Ваша оценка: ${e} ★`,modalRatingLow:e=>`Выбранная оценка: ${e} ★`,modalRatingHigh:e=>`Ваша оценка: ${e} ★`,modalReviewTitle:"Оценка качества",modalReviewSub:"Ваше мнение очень важно для нас",lowTitle:"Помогите нам улучшить сервис",lowSub:"Вы можете отправить отзыв в WhatsApp.",tags:["Обслуживание","Качество","Чистота","Время ожидания"],msgPlaceholder:"Напишите здесь ваше пожелание или замечание...",waBtn:"Отправить в WhatsApp",waCardTitle:"WhatsApp",waCardDesc:"Открыть чат",waGreeting:(e,t)=>`Здравствуйте! Обратная связь по заведению "${e}"${t?` (${t}★)`:""}:`,waCategory:"Категория",waDefaultMsg:"Есть замечание по качеству обслуживания.",copyReview:"Копировать",gisBtn:"⭐ Оставить отзыв в 2GIS",gisWebBtn:"Открыть в браузере",copiedBtn:"Скопировано! ✓",copiedToast:"Скопировано! ✓",wifiTitle:"Подключиться к Wi-Fi",wifiSub:e=>`Бесплатный интернет • ${e}`,wifiNoPass:"Без пароля",wifiQrHint:"Отсканируйте QR-код камерой или скопируйте пароль",wifiSsidLabel:"Название сети (Wi-Fi):",wifiPwdLabel:"Пароль:",wifiCopyBtn:"Скопировать пароль",igTitle:"Наш Instagram",igDesc:"Новости, акции и фотографии"}};function wt(){return nt[c.lang]||nt.kk}function ot(e,t){let n=(e||"#D4AF37").replace("#","");if(n.length!==6)return`rgba(212, 175, 55, ${t})`;let[o,i,a]=[0,2,4].map(r=>parseInt(n.substring(r,r+2),16));return`rgba(${o}, ${i}, ${a}, ${t})`}function vt(e){let t=(e||"#D4AF37").replace("#","");if(t.length!==6)return"#09090B";let[n,o,i]=[0,2,4].map(a=>parseInt(t.substring(a,a+2),16));return(.299*n+.587*o+.114*i)/255>.6?"#09090B":"#FFFFFF"}function Q(e,t){let n=document.documentElement,o=e==="light"?"light":"dark";n.setAttribute("data-theme",o);let i=/^#[0-9A-Fa-f]{6}$/.test(t)?t:"#D4AF37";n.style.setProperty("--accent",i),n.style.setProperty("--accent-soft",ot(i,o==="light"?.12:.15)),n.style.setProperty("--accent-border",ot(i,.42)),n.style.setProperty("--accent-contrast",vt(i));let a=document.getElementById("public-theme-toggle-btn");a&&(a.textContent=o==="light"?"🌙":"☀️")}function q(e){let t=document.getElementById("toast-notification");t.textContent=e,t.classList.remove("hidden"),clearTimeout(window._toastTimer),window._toastTimer=setTimeout(()=>t.classList.add("hidden"),2400)}function oe(e,t,n){let o=wt(),i=()=>{q(o.copiedToast),t?.()},a=()=>{let r=document.createElement("textarea");r.value=e,r.style.cssText="position:fixed;opacity:0;",(document.querySelector("dialog[open]")||document.body).appendChild(r),r.select();let p=!1;try{p=document.execCommand("copy")}catch{}finally{r.remove()}p?i():n?.()};if(navigator.clipboard?.writeText)try{navigator.clipboard.writeText(e).then(i,a)}catch{a()}else a()}var I=e=>document.getElementById(e);function it({edit:e,remove:t,logout:n}){let o=I("admin-dashboard"),i=I("dashboard-clients"),a=I("dashboard-status"),r=I("client-dialog"),d=I("client-form");de(I("new-business-type"));let p=I("client-form-status"),b=d.querySelector('button[type="submit"]'),f=I("client-cancel"),y,E=[],k=!1,v=I("client-search");v.oninput=$;function S(F,B){let x=document.createElement("button");return x.type="button",x.textContent=F,x.onclick=B,x}function $(){a.textContent=E.length?"":s("Клиенттер әлі қосылмаған.");let F=v.value.trim().toLocaleLowerCase();i.replaceChildren();for(let[B,{companyId:x,name:A,address:N,subtitle:H,sitePaused:R}]of E.entries()){let l=String(B+1).padStart(3,"0");if(![l,A,N,H,x].join(" ").toLocaleLowerCase().includes(F))continue;let u=document.createElement("article");u.className="client-card";let m=document.createElement("h2");m.textContent=`${l} · ${A}`;let C=document.createElement("p");C.textContent=[N||H,R&&s("Сайт тоқтатылған")].filter(Boolean).join(" · "),u.append(m,C);let L=document.createElement("details"),P=document.createElement("summary");P.textContent=s("Толық ID");let V=document.createElement("p");V.textContent=x,L.append(P,V,S(s("ID көшіру"),()=>oe(x))),u.append(L);let X=document.createElement("div");X.className="cabinet-actions",X.append(S(s("Ашу"),()=>e(x)),S(s("NFC сілтемесі"),()=>oe(Y(x))),S(R?s("Сайтты қайта қосу"):s("Сайтты уақытша тоқтату"),async()=>{if(k)return;let j=R?s("Қонақтарға сайтты қайта ашасыз ба?"):s("Қонақтар үшін сайтты уақытша тоқтатасыз ба?");if(confirm(`${A} · ${x}
${j}`)){k=!0;try{await Ke(x,!R),a.textContent=R?s("Сайт қайта қосылды."):s("Сайт уақытша тоқтатылды.")}catch{a.textContent=s("Сайт күйін өзгерту мүмкін болмады. Байланыс пен рұқсатты тексеріңіз.")}finally{k=!1}}}),S(s("Өшіру"),async()=>{let j=await t({companyId:x,name:A});j&&(a.textContent=j)})),u.append(X),i.append(u)}}return d.onsubmit=async F=>{if(F.preventDefault(),b.disabled)return;let B=Object.fromEntries(new FormData(d)),x=B.name.trim();if(!x){p.textContent=s("Мекеме атауын жазыңыз.");return}let A=crypto.randomUUID().replaceAll("-",""),N=B.gisUrl.trim(),H=B.whatsapp.trim();b.disabled=!0,f.disabled=!0,p.textContent=s("Сақталып жатыр…");try{await ue({name:x,gisUrl:N,whatsapp:H,subtitle:B.subtitle.trim(),type:B.type,theme:"dark",accent:ne[B.type].accent,logo:"",bonusText:"",menuUrl:"",wifiName:"",wifiPass:"",instagramUrl:"",blocks:{..._,showBonus:!1,showRating:!!N,showMenu:!1,showWifi:!1,showInstagram:!1,showWhatsapp:!!H}},A,!0),r.close(),await e(A,!0)}catch{p.textContent=s("Мекемені сақтау мүмкін болмады.")}finally{b.disabled=!1,f.disabled=!1}},r.addEventListener("cancel",F=>{b.disabled&&F.preventDefault()}),I("create-client").onclick=()=>{d.reset(),p.textContent="",r.showModal()},f.onclick=()=>r.close(),I("dashboard-logout").onclick=n,{render:$,show(){o.hidden=!1,a.textContent=s("Клиенттер жүктеліп жатыр…"),y=ze(F=>{E=F,$()},()=>{a.textContent=s("Клиенттер тізімі жүктелмеді.")})},hide(){E=[],y?.(),y=null,i.replaceChildren(),o.hidden=!0}}}function st(){let e=I("owner-password-dialog"),t=I("owner-password-form"),n=I("owner-password-status"),o=t.querySelector('button[type="submit"]'),i=I("owner-password-cancel");I("owner-password-open").onclick=()=>e.showModal(),i.onclick=()=>e.close(),e.addEventListener("cancel",a=>{o.disabled&&a.preventDefault()}),e.addEventListener("close",()=>{t.reset(),n.textContent=""}),t.onsubmit=async a=>{if(a.preventDefault(),o.disabled)return;let{currentPassword:r,newPassword:d,repeatPassword:p}=Object.fromEntries(new FormData(t));if(d!==p){n.textContent=s("Жаңа құпиясөздер сәйкес келмейді.");return}o.disabled=!0,i.disabled=!0;try{let b=firebase.auth().currentUser;if(!b?.email)throw new Error("session-required");let f=firebase.auth.EmailAuthProvider.credential(b.email,r);await b.reauthenticateWithCredential(f),await b.updatePassword(d),e.close(),q(s("Құпиясөз өзгертілді."))}catch(b){n.textContent=["auth/wrong-password","auth/invalid-credential"].includes(b.code)?s("Қазіргі құпиясөзді тексеріңіз."):s("Құпиясөзді өзгерту мүмкін болмады.")}finally{o.disabled=!1,i.disabled=!1}}}var M,ke=0,T,K=0,g=!1,G=[],me,fe="",Ie=!1;function pe(){let e=Array.from(document.querySelectorAll("#menu-categories input"),t=>t.value);return JSON.stringify([at(),e])}function Z(){let e=document.getElementById("menu-upload-list");e.replaceChildren(),G.forEach((t,n)=>{let o=document.createElement("li");o.className="flex items-center gap-3 text-xs";let i=document.createElement("img");W(t)?et(M,t).then(r=>{i.isConnected&&(i.src=r)}).catch(()=>{i.isConnected&&(i.alt=w()?"Не удалось загрузить фото":"Сурет жүктелмеді")}):i.src=t,i.alt=w()?"Фото "+(n+1):`${n+1}-сурет`,i.className="w-16 h-16 object-contain rounded-lg";let a=document.createElement("button");a.type="button",a.textContent=w()?"Удалить фото "+(n+1):`${n+1}-суретті өшіру`,a.onclick=()=>{g||(G.splice(n,1),Z())},o.append(i,a),e.append(o)})}function Et(e,t){let n=new FileReader;n.onload=o=>{let i=new Image;i.onload=()=>{let a=document.createElement("canvas");a.width=a.height=140;let r=Math.min(i.width,i.height);a.getContext("2d").drawImage(i,(i.width-r)/2,(i.height-r)/2,r,r,0,0,140,140),t(a.toDataURL("image/jpeg",.82))},i.src=o.target.result},n.readAsDataURL(e)}function kt(){return{showBonus:!!document.getElementById("blk-bonus")?.checked,showRating:!!document.getElementById("blk-rating")?.checked,showMenu:!!document.getElementById("blk-menu")?.checked,showWifi:!!document.getElementById("blk-wifi")?.checked,showInstagram:!!document.getElementById("blk-instagram")?.checked,showTikTok:document.getElementById("blk-tiktok").checked,showWhatsapp:!!document.getElementById("blk-whatsapp")?.checked}}function It(e){let t={..._,...e||{}};document.getElementById("blk-bonus")&&(document.getElementById("blk-bonus").checked=t.showBonus),document.getElementById("blk-rating")&&(document.getElementById("blk-rating").checked=t.showRating),document.getElementById("blk-menu")&&(document.getElementById("blk-menu").checked=t.showMenu),document.getElementById("blk-wifi")&&(document.getElementById("blk-wifi").checked=t.showWifi),document.getElementById("blk-instagram")&&(document.getElementById("blk-instagram").checked=t.showInstagram),document.getElementById("blk-tiktok").checked=t.showTikTok,document.getElementById("blk-whatsapp")&&(document.getElementById("blk-whatsapp").checked=t.showWhatsapp)}function at(){let e=document.getElementById("inp-logo-url").value.trim();return{type:document.getElementById("inp-business-type").value||"universal",theme:T.theme||"dark",accent:document.getElementById("inp-accent-picker").value||"#D4AF37",logo:e||c.uploadedDataUrlLogo,name:document.getElementById("inp-name").value.trim()||"МЕКЕМЕ АТАУЫ",subtitle:document.getElementById("inp-subtitle").value.trim(),gisUrl:document.getElementById("inp-gis").value.trim()||"https://2gis.kz",whatsapp:document.getElementById("inp-wa").value.trim(),bonusText:document.getElementById("inp-bonus").value.trim(),menuUrl:document.getElementById("inp-menu-url").value.trim(),menuText:document.getElementById("inp-menu-text").value.trim(),menuImages:G,wifiName:document.getElementById("inp-wifi-name").value.trim(),wifiPass:document.getElementById("inp-wifi-pass").value.trim(),instagramUrl:document.getElementById("inp-ig").value.trim(),tiktokUrl:document.getElementById("inp-tiktok").value.trim(),address:document.getElementById("inp-address").value.trim(),businessHours:document.getElementById("inp-hours").value.trim(),infoNote:document.getElementById("inp-info-note").value.trim(),blocks:kt()}}function ge(e){document.getElementById("inp-business-type").value=Object.hasOwn(ne,e.type)?e.type:"universal";let t=e.theme==="light";document.getElementById("theme-light-btn").className=t?"px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition":"px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65",document.getElementById("theme-dark-btn").className=t?"px-2.5 py-1 rounded-lg text-[11px] font-bold transition opacity-65":"px-2.5 py-1 rounded-lg text-[11px] font-bold accent-bg transition",document.getElementById("inp-accent-picker").value=e.accent||"#D4AF37",document.querySelectorAll("#accent-swatches button").forEach(n=>{let o=n.dataset.color.toLowerCase()===(e.accent||"").toLowerCase();n.style.borderColor=o?"var(--text-primary)":"transparent",n.style.transform=o?"scale(1.12)":"scale(1)"})}function rt(e,t=!0){t&&(He(xe(e.menuCatalog)),document.getElementById("legacy-menu-text").open=!1,document.getElementById("menu-editor-status").textContent=""),c.uploadedDataUrlLogo=e.logo?.startsWith("data:")?e.logo:"",document.getElementById("inp-logo-url").value=e.logo&&!e.logo.startsWith("data:")?e.logo:"",document.getElementById("inp-name").value=e.name||"",document.getElementById("inp-subtitle").value=e.subtitle||"",document.getElementById("inp-gis").value=e.gisUrl||"",document.getElementById("inp-wa").value=e.whatsapp||"",document.getElementById("inp-bonus").value=e.bonusText||"",document.getElementById("inp-menu-url").value=e.menuUrl||"",document.getElementById("inp-menu-text").value=e.menuText||"",document.getElementById("inp-wifi-name").value=e.wifiName||"",document.getElementById("inp-wifi-pass").value=e.wifiPass||"",document.getElementById("inp-ig").value=e.instagramUrl||"",document.getElementById("inp-tiktok").value=e.tiktokUrl||"",document.getElementById("inp-address").value=e.address||"",document.getElementById("inp-hours").value=e.businessHours||"",document.getElementById("inp-info-note").value=e.infoNote||"",T={...e},It(e.blocks),ge(e),le(document.getElementById("inp-business-type").value)}function Bt(e){let t=Y(e);document.getElementById("generated-url-output").value=t;let n=new TextEncoder().encode(t).length;document.getElementById("nfc-bytes-badge").textContent=`${n} байт (NTAG213: max 144 / NTAG215: max 504)`;let o=document.getElementById("generated-link-box");o.classList.remove("hidden"),o.scrollIntoView({block:"nearest"})}async function Ct({companyId:e,name:t}){if(g||c.editorRole!=="admin"||!window.confirm(w()?"Удалить «"+t+"»? Ссылка NFC перестанет работать.":`«${t}» мекемесін (ID: ${e}) өшіру керек пе? Оның NFC сілтемесі енді ашылмайды.`))return;let n=document.getElementById("publish-status");g=!0,n.textContent=s("Мекеме өшіріліп жатыр…");try{return await tt(e),M===e&&(M=null),n.textContent=s("Мекеме өшірілді."),n.textContent}catch(o){return n.textContent=o.code==="permission-denied"?s("Өшіруге рұқсат жоқ. Firestore ережелерін жаңартыңыз."):s("Мекемені өшіру мүмкін болмады."),n.textContent}finally{g=!1}}function lt(e,t){let n=++K;for(let d of document.querySelectorAll(".setting"))d.open=!1;M=e,ke=t.version||0,document.getElementById("editor-subtitle").textContent=t.name||e,G=D(t.menuImages),document.getElementById("inp-menu-images").value="",document.getElementById("menu-upload-status").textContent="",Z(),rt(t),me=pe(),Ie=!1,fe="",document.getElementById("inp-logo-file").value="",document.getElementById("editing-business-id").textContent=w()?"ID заведения: "+e:`Мекеме ID: ${e||"—"}`,document.getElementById("publish-status").textContent="",document.getElementById("generated-link-box").classList.add("hidden");let o=document.getElementById("owner-binding"),i=document.getElementById("owner-uid"),a=document.getElementById("owner-status"),r=c.editorRole==="admin";o.classList.toggle("hidden",!r),o.disabled=!0,i.value="",a.textContent="",r&&(a.textContent=s("Рұқсат жүктеліп жатыр…"),Qe(e).then(d=>{n===K&&(i.value=d,fe=i.value.trim(),o.disabled=!1,a.textContent="")}).catch(()=>{n===K&&(a.textContent=s("Рұқсатты жүктеу мүмкін болмады."))}))}async function St(e,t=!1){if(g||c.editorRole!=="admin")return;let n=document.getElementById("publish-status");g=!0,n.textContent=s("Мекеме жүктеліп жатыр…");try{let o=await Ee(e);if(!o)throw new Error("missing-business");return lt(e,o),dt(),document.querySelector(".settings-list").scrollTop=0,t&&(document.getElementById("setting-security").open=!0,document.getElementById("owner-binding").scrollIntoView({block:"center"})),!0}catch{n.textContent=s("Мекемені жүктеу мүмкін болмады.")}finally{g=!1}}function dt(){let e=c.editorRole==="admin";document.getElementById("editor-title").textContent=e?s("Мекеме баптаулары"):s("Мекеме иесінің кабинеті"),document.getElementById("apply-and-generate-btn").textContent=e?s("Сақтау және NFC сілтемесін көрсету"):s("Өзгерістерді сақтау"),document.getElementById("owner-password-open").classList.toggle("hidden",e),document.getElementById("previous-profile").classList.toggle("hidden",!e),document.querySelector('[data-close="generator-modal"]').classList.toggle("hidden",!e),document.getElementById("generator-modal").classList.remove("hidden")}async function Lt(){let e=O(),t=e?await Ee(e):null;if(!t)throw new Error("missing-business");lt(e,t),dt()}function ct(e){let t=ee();if(!t)return;let n=document.getElementById("pin-security-modal"),o=t==="owner"?O():null,i=document.getElementById("close-owner-login");o&&i&&(i.classList.remove("hidden"),i.onclick=()=>{g||window.location.replace(Y(o))});let a=it({edit:async(l,u)=>{await St(l,u)||q(s("Мекемені жүктеу мүмкін болмады."))},remove:Ct,logout:()=>document.getElementById("lock-admin-btn").click()});st(),Ge();let r=document.getElementById("inp-business-type");de(r),document.getElementById("previous-profile").onclick=async()=>{if(g||c.editorRole!=="admin"||!M||!confirm(s("Алдыңғы нұсқаны ашасыз ба? Сақталмаған өзгерістер ауыстырылады.")))return;g=!0;let l=document.getElementById("publish-status");try{let u=await Xe(M);if(!u.exists){l.textContent=s("Алдыңғы нұсқа әлі жоқ.");return}let m=u.data();rt(m),G=D(m.menuImages),Z(),l.textContent=s("Алдыңғы нұсқа ашылды. Тексеріп, сақтаңыз.")}catch{l.textContent=s("Нұсқа жүктелмеді. Қайталап көріңіз.")}finally{g=!1}},document.getElementById("login-title").textContent=t==="admin"?s("Бас әкімшіге кіру"):s("Мекеме иесінің кабинетіне кіру"),Ue(()=>{if(document.getElementById("admin-dashboard").hidden||a.render(),M){document.getElementById("editing-business-id").textContent=(w()?"ID заведения: ":"Мекеме ID: ")+M,Z(),le(r.value);for(let l of document.querySelectorAll("#menu-categories .menu-category"))l.querySelector(".category-name").value.trim()||(l.querySelector("summary").textContent=s("Жаңа санат"))}document.getElementById("inp-tiktok").setCustomValidity("")}),n.classList.remove("hidden"),document.getElementById("pin-verify-form").addEventListener("submit",async l=>{l.preventDefault();let u=l.currentTarget.querySelector('[type="submit"]'),m=document.getElementById("pin-code-input"),C=document.getElementById("pin-error-msg");if(!g){g=!0,u.disabled=!0,C.classList.add("hidden");try{if(!await e)throw new Error("firebase-unavailable");c.editorRole=await Ye(document.getElementById("admin-email").value.trim(),m.value),t==="admin"?a.show():await Lt(),document.getElementById("pin-security-modal").classList.add("hidden")}catch(L){c.editorRole&&await ce().catch(()=>{}),c.editorRole=null,console.error("Firebase Auth:",L.code||L.message),C.classList.remove("hidden")}finally{m.value="",u.disabled=!1,g=!1}}});async function d(){if(!g){g=!0;try{if(await ce(),a.hide(),++K,c.editorRole=null,document.getElementById("admin-email").value="",document.getElementById("generator-modal").classList.add("hidden"),o){window.location.replace(Y(o));return}n.classList.remove("hidden")}catch{q(s("Аккаунттан шығу сәтсіз аяқталды."))}finally{g=!1}}}async function p(){if(g||!M||c.editorRole!=="admin")return;let l=document.getElementById("owner-binding"),u=document.getElementById("owner-status"),m=document.getElementById("owner-uid").value.trim();g=!0,l.disabled=!0,u.textContent=s("Рұқсат сақталып жатыр…");try{return await Ze(M,m),fe=m,u.textContent=m?s("Иесінің рұқсаты сақталды."):s("Иесінің рұқсаты алынды."),!0}catch{u.textContent=s("Рұқсатты сақтау мүмкін болмады.")}finally{l.disabled=!1,g=!1}}document.getElementById("save-owner-btn").onclick=p,r.addEventListener("change",()=>{T.type=r.value,le(r.value)}),["dark","light"].forEach(l=>{document.getElementById(`theme-${l}-btn`).addEventListener("click",()=>{T.theme=l,Q(l,T.accent),ge(T)})}),document.querySelectorAll("#accent-swatches button").forEach(l=>{l.addEventListener("click",()=>{T.accent=l.dataset.color,Q(T.theme,T.accent),ge(T)})}),document.getElementById("inp-accent-picker").addEventListener("input",l=>{T.accent=l.target.value,Q(T.theme,T.accent),ge(T)});for(let l of["inp-logo-file","inp-logo-camera"])document.getElementById(l).addEventListener("change",u=>{if(!u.target.files[0])return;let m=K,C=u.target.files[0];u.target.value="",Et(C,L=>{m===K&&(c.uploadedDataUrlLogo=L,document.getElementById("inp-logo-url").value="",q(s("Логотип жүктелді ✓")))})});document.getElementById("clear-logo-btn").addEventListener("click",()=>{c.uploadedDataUrlLogo="",document.getElementById("inp-logo-url").value="",document.getElementById("inp-logo-file").value="",q(s("Логотип өшірілді"))});for(let l of["inp-menu-images","inp-menu-camera"])document.getElementById(l).addEventListener("change",async u=>{let m=u.currentTarget,C=Array.from(m.files);if(m.value="",g||!C.length)return;let L=document.getElementById("menu-upload-status");if(C.length+G.length>we){L.textContent=s("Барлығы 5 суретке дейін қосуға болады.");return}g=!0,m.disabled=!0,L.textContent=s("Суреттер өңделіп жатыр…");try{let P=await Promise.all(C.map($e));G.push(...P),document.getElementById("blk-menu").checked=!0,Z(),L.textContent=s("Суреттер қосылды. Өзгерістерді сақтаңыз.")}catch{L.textContent=s("Сурет ашылмады. 20 МБ-тан кіші JPG, PNG немесе WebP файлын қолданыңыз.")}finally{m.disabled=!1,g=!1}});for(let l of["inp-menu-text","inp-menu-url"])document.getElementById(l).addEventListener("input",u=>{u.target.value.trim()&&(document.getElementById("blk-menu").checked=!0)});let b=document.getElementById("inp-tiktok");b.addEventListener("input",()=>b.setCustomValidity(""));let f=document.getElementById("lock-admin-btn"),y=document.getElementById("apply-and-generate-btn"),E=document.getElementById("save-menu-categories");async function k(l){if(g||!c.editorRole)return;let u=b.value.trim();if(b.setCustomValidity(u&&!ye(u)?s("https:// арқылы басталатын TikTok сілтемесін енгізіңіз."):""),!b.validity.valid){document.getElementById("setting-contact").open=!0,b.reportValidity();return}let m=Ve(),C=document.getElementById("menu-editor-status");if(C.textContent=m.error||"",m.error){document.getElementById("setting-menu").open=!0,m.input?(m.input.closest("details").open=!0,m.input.focus()):C.scrollIntoView({block:"nearest"});return}let L={...at(),menuCatalog:m.value},P=l?C:document.getElementById("publish-status"),V=M;if(!V){P.textContent=s("Профиль жүктелмеді. NFC сілтемесін қайта ашыңыз немесе жаңа мекеме жасаңыз.");return}if(!navigator.onLine){P.textContent=s("Интернет жоқ. Өзгерістер сақталмады. Байланыс қосылғанда қайта басыңыз.");return}g=!0;let X=pe(),j=[y,E,f];j.forEach(U=>{U.disabled=!0}),document.getElementById("generated-link-box").classList.add("hidden"),P.textContent=s("Firestore-ға сақталып жатыр…");try{let U=await ue(L,V,!1,ke);G=U;let Be=JSON.parse(X);return Be[0].menuImages=U,me=JSON.stringify(Be),Z(),Ie=!0,ke++,je(),c.editorRole==="admin"&&Bt(V),P.textContent=s("Өзгерістер сақталды."),!0}catch(U){console.error(s("Firestore сақтау қатесі:"),U.code||U.message),P.textContent=U.message==="stale"?s("Деректер басқа терезеде өзгерді. Мәтінді көшіріп, кабинетті қайта ашыңыз."):U.code==="permission-denied"?s("Жазуға рұқсат берілмеді. Аккаунттың осы мекемеге рұқсатын тексеріңіз."):s("Сақтау сәтсіз аяқталды. Байланысты тексеріп, қайталаңыз.")}finally{j.forEach(U=>{U.disabled=!1}),g=!1}}let v=document.getElementById("generator-modal"),S=document.getElementById("exit-dialog"),$=()=>!v.classList.contains("hidden"),F=()=>c.editorRole==="admin"&&document.getElementById("owner-uid").value.trim()!==fe,B=()=>$()&&(pe()!==me||F()),x=!1,A=0;function N(){v.classList.add("hidden"),document.body.style.overflow="",A=0}function H(){return S.querySelector("h2").textContent=w()?"Сохранить изменения перед выходом?":"Шығар алдында өзгерістерді сақтайсыз ба?",S.querySelector("[value=save]").textContent=w()?"Сохранить и выйти":"Сақтап шығу",S.querySelector("[value=discard]").textContent=w()?"Выйти без сохранения":"Сақтамай шығу",S.querySelector("[value=cancel]").textContent=s("Бас тарту"),S.returnValue="cancel",new Promise(l=>{S.addEventListener("close",()=>l(S.returnValue),{once:!0}),S.showModal()})}async function R(l){if(!(x||g)){x=!0;try{if(B()){let u=await H();if(u==="save"){if(pe()!==me&&!await k(!1))return;if(F()&&!await p()){document.getElementById("setting-security").open=!0;return}if(B())return;q(s("Өзгерістер сақталды.")),v.inert=!0,await new Promise(m=>setTimeout(m,850))}else if(u!=="discard")return}await l()}finally{v.inert=!1,x=!1}}}v.querySelector('[data-close="generator-modal"]').onclick=()=>R(N),v.addEventListener("click",l=>{t==="admin"&&l.target===v&&R(N)}),f.onclick=()=>R(d),document.addEventListener("click",()=>{A=0},!0),v.addEventListener("input",()=>{g||(document.getElementById("publish-status").textContent="")}),window.addEventListener("beforeunload",l=>{B()&&(l.preventDefault(),l.returnValue=!0)}),Ne(()=>{let l=document.querySelector("dialog[open]");if(l)return l.dispatchEvent(new Event("cancel",{cancelable:!0}))&&l.close("cancel"),!0;if(g||x)return!0;if($()){let m=v.querySelector(".setting[open] details[open], .setting[open] #legacy-menu-text[open]")||v.querySelector(".setting[open]");if(m)return m.open=!1,m.querySelector("summary").focus({preventScroll:!0}),m.querySelector("summary").scrollIntoView({block:"nearest"}),!0;if(B())return R(t==="admin"?N:d),!0}if($()&&Date.now()<A)return A=0,R(t==="admin"?N:d),!0;A=Date.now()+2400;let u=w()?"Нажмите «Назад» ещё раз, чтобы выйти":"Шығу үшін «Артқа» батырмасын тағы бір рет басыңыз";return q(($()&&Ie?s("Өзгерістер сақталды.")+" ":"")+u),$()}),y.addEventListener("click",()=>k(!1)),E.addEventListener("click",()=>k(!0)),document.getElementById("copy-nfc-url-btn").addEventListener("click",function(){oe(document.getElementById("generated-url-output").value,()=>{this.textContent=s("Сілтеме көшірілді! ✓"),setTimeout(()=>{this.textContent=s("🔗 NFC сілтемені көшіру")},2200)})})}function Tt(e){return new Promise((t,n)=>{let o=document.createElement("script");o.async=!1,o.src=`https://www.gstatic.com/firebasejs/10.12.2/firebase-${e}-compat.js`,o.onload=t,o.onerror=n,document.head.appendChild(o)})}function Gn(e){let t=Promise.all(["app","auth","firestore"].map(Tt)).then(Je).catch(()=>!1);document.getElementById("cloud-status").insertAdjacentHTML("afterend",Me),Re(),Q(c.userTheme,c.config.accent),ct(t),Ce(s);let o=document.getElementById("generator-modal").querySelectorAll(".setting");for(let i of o)i.addEventListener("toggle",()=>{if(i.open){for(let a of o)a!==i&&(a.open=!1);i.contains(document.activeElement)&&document.activeElement.tagName!=="SUMMARY"||i.querySelector("summary").scrollIntoView({block:"start"})}});t.then(i=>{if(i)return;let a=document.getElementById("pin-error-msg");a.textContent=s("Кіру бетін жүктеу мүмкін болмады. Бетті жаңартып көріңіз."),a.classList.remove("hidden")})}export{Gn as mount};
