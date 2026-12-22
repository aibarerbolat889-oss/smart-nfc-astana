import {AUTO,bindLogo,palette,paint,applyCover} from "./brand.js?v=34ad4894d01c";

// Shared by the owner cabinet and the local-only demo.
export function designer(root,change,onPhoto=()=>{}){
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
 .brand-preview.photo-cover{background:linear-gradient(#0007,#000a),var(--cover) center/cover no-repeat,var(--hero)}
 .brand-preview.photo-cover svg{display:none}
 .cover-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
 .cover-row label,.cover-row button{display:flex;align-items:center;justify-content:center;border-radius:13px;padding:10px 12px;font-weight:600;font-size:14px;min-height:46px;cursor:pointer;border:1px solid #82928d55;color:var(--text-primary)}
 .cover-row label{position:relative;flex:1;gap:9px;background:var(--card-bg)}
 .cover-row label:focus-within{outline:2px solid currentColor}
 .cover-row input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
 .cover-status:empty{display:none}
 </style>
 <section class="brand-control">
  <div class="brand-preview" aria-hidden="true">
   <svg viewBox="0 0 300 145" preserveAspectRatio="none" fill="none" stroke-width=".65"></svg>
   <img alt="" hidden><span></span><strong></strong><small></small>
  </div>
  <div class="brand-options"><button type="button"></button><button type="button"></button></div>
  <p role="status"></p>
  <div class="cover-row">
   <label><svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1.4"/><path d="M4 18l5-5 3 3 4-5 5 6"/></svg><span class="cover-label"></span><input type="file" accept="image/*"></label>
   <button class="cover-clear" type="button" hidden></button>
  </div>
  <p class="cover-status" role="status"></p>
 </section>`;
 const find=q=>root.querySelector(q);
 find("svg").innerHTML=Array.from({length:14},(_,i)=>'<path d="M-5 '+(36+i*6)+' Q80 '+(200-i*4)+' 183 '+(98+i*4)+' T340 '+(30+i*4)+'"/>').join("");
 const [automatic,manual]=root.querySelectorAll("button");
 const img=find("img"), letters=find("span"), preview=find(".brand-preview");
 const file=find(".cover-row input"),remove=find(".cover-clear"),status=find(".cover-status");
 let lastManual,sequence=0,russian=false;
 file.onchange=async()=>{
   const photo=file.files[0];
   if(!photo)return;
   file.value="";
   const id=++sequence;
   status.textContent=russian?"Обработка фото…":"Сурет өңделуде…";
   onPhoto(undefined,true);
   try{
     const result=await encodePhoto(photo);
     if(id!==sequence)return;
     status.textContent="";
     onPhoto(result,false);
   }catch{
     if(id!==sequence)return;
     status.textContent=russian?"Не удалось открыть фото. Выберите JPG или PNG.":"Сурет ашылмады. JPG немесе PNG таңдаңыз.";
     onPhoto(undefined,false);
   }
 };
 remove.onclick=()=>{sequence++;status.textContent="";onPhoto("",false)};
 automatic.onclick=()=>change(AUTO);
 manual.onclick=()=>change(lastManual);
 return ({type,accent,logo,name,light,ru,cover=""},reset=false)=>{
   if(reset){lastManual=null;sequence++;status.textContent="";onPhoto(undefined,false)}
   russian=ru;
   applyCover(preview,cover);
   find(".cover-label").textContent=cover?(ru?"Заменить фон":"Фонды ауыстыру"):(ru?"Выбрать фото для фона":"Фонға сурет қосу");
   remove.hidden=!cover;
   remove.textContent=ru?"Убрать фон":"Фонды алып тастау";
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

// Resize and re-encode locally. No original file, location metadata or
// external image-service URL is stored with the public profile.
export async function encodePhoto(file){
 const url=URL.createObjectURL(file);
 try{
   const image=new Image();
   image.src=url;
   await image.decode();
   const w=image.naturalWidth,h=image.naturalHeight;
   if(!w||!h)throw new Error("invalid-photo");
   const canvas=document.createElement("canvas");
   const ctx=canvas.getContext("2d",{alpha:false});
   for(const size of [1120,880,680,512,384]){
     const factor=Math.min(1,size/Math.max(w,h));
     canvas.width=Math.max(1,Math.round(w*factor));
     canvas.height=Math.max(1,Math.round(h*factor));
     ctx.fillStyle="#222";ctx.fillRect(0,0,canvas.width,canvas.height);
     ctx.drawImage(image,0,0,canvas.width,canvas.height);
     for(const quality of [.82,.66,.5]){
       let data=canvas.toDataURL("image/webp",quality);
       if(!data.startsWith("data:image/webp;"))data=canvas.toDataURL("image/jpeg",quality);
       if(data.length<=82000&&data.startsWith("data:image/"))return data;
     }
   }
   throw new Error("photo-too-large");
 }finally{URL.revokeObjectURL(url)}
}
