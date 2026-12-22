import {AUTO,bindLogo,palette,paint} from "./brand.js?v=08ebfa3d8e6e";

// Shared by the owner cabinet and the local-only demo.
export function designer(root,change){
 root.innerHTML=`
 <style>
 .brand-control{display:grid;gap:12px;min-width:0}
 .brand-preview{position:relative;isolation:isolate;overflow:hidden;display:grid;justify-items:center;gap:8px;padding:18px 12px;border-radius:18px;background:var(--hero);color:white;text-align:center}
 .brand-preview svg{inset:0;width:100%;height:100%;position:absolute;z-index:-1;opacity:.4;stroke:var(--wave)}
 .brand-preview img,.brand-preview span{width:60px;height:60px;object-fit:contain;border-radius:50%;border:1px solid var(--wave);background:white}
 .brand-preview span{display:grid;place-items:center;background:var(--ink);color:var(--wave);font:24px Georgia,serif}
 .brand-preview strong{font:18px Georgia,serif;letter-spacing:.065em;word-break:break-word}
 .brand-preview small{padding:6px 14px;border-radius:12px;background:var(--button);color:var(--on-button);font-weight:600;font-size:12px}
 .brand-options{display:grid;grid-template-columns:1fr 1fr;gap:4px;border-radius:15px;padding:4px;background:var(--card-bg)}
 .brand-options button{min-height:46px;padding:6px 4px;font-size:13px;font-weight:650;color:var(--text-secondary);border-radius:12px}
 .brand-options [aria-pressed=true]{background:var(--button);color:var(--on-button)}
 .brand-control p{font-size:13px;line-height:1.45;color:var(--text-secondary)}
 .brand-control [hidden]{display:none!important}
 </style>
 <section class="brand-control">
  <div class="brand-preview" aria-hidden="true">
   <svg viewBox="0 0 300 145" preserveAspectRatio="none" fill="none" stroke-width=".65"></svg>
   <img alt="" hidden><span></span><strong></strong><small></small>
  </div>
  <div class="brand-options"><button type="button"></button><button type="button"></button></div>
  <p role="status"></p>
 </section>`;
 const find=q=>root.querySelector(q);
 find("svg").innerHTML=Array.from({length:14},(_,i)=>'<path d="M-5 '+(36+i*6)+' Q80 '+(200-i*4)+' 183 '+(98+i*4)+' T340 '+(30+i*4)+'"/>').join("");
 const [automatic,manual]=root.querySelectorAll("button");
 const img=find("img"), letters=find("span"), preview=find(".brand-preview");
 let lastManual;
 automatic.onclick=()=>change(AUTO);
 manual.onclick=()=>change(lastManual);
 return ({type,accent,logo,name,light,ru},reset=false)=>{
   if(reset)lastManual=null;
   const label=name?.trim()|| (ru?"Название":"Мекеме атауы");
   letters.textContent=label.slice(0,2).toUpperCase();
   find("strong").textContent=label;
   find("small").textContent=ru?"Оставить отзыв":"Пікір қалдыру";
   automatic.textContent=ru?"Автодизайн":"Автоматты дизайн";
   manual.textContent=ru?"Выбрать цвет":"Өзім таңдаймын";
   bindLogo(img,logo,(visible,color)=>{
     const scheme=palette(type,accent,color,light);
     if(!scheme.auto)lastManual=scheme.base.toLowerCase();
     manual.onclick=()=>change(lastManual||scheme.base.toLowerCase());
     automatic.setAttribute("aria-pressed",String(scheme.auto));
     manual.setAttribute("aria-pressed",String(!scheme.auto));
     img.hidden=!visible;letters.hidden=visible;
     paint(preview,scheme);
     find(".brand-options").style.setProperty("--button",scheme.vars["--button"]);
     find(".brand-options").style.setProperty("--on-button",scheme.vars["--on-button"]);
     find("p").textContent=!scheme.auto?(ru?"Цвет выбран вручную.":"Түсті өзіңіз таңдадыңыз."):
       color?(ru?"Палитра подобрана по логотипу.":"Түстер логотипке сай таңдалды."):
       !logo?(ru?"Цвета по типу бизнеса. Добавьте логотип для подбора цвета.":"Түстер мекеме түріне сай таңдалды. Логотип қоссаңыз, фон соған бейімделеді."):
       (ru?"Используются цвета категории. Для точного подбора загрузите цветной логотип с устройства.":"Санат түстері қолданылды. Түсті логотипті құрылғыдан жүктеп көріңіз.");
   });
 };
}
