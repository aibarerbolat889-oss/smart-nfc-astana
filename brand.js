// Firestore permits only a six-digit hex accent. This exact mixed-case token
// represents Auto. Manual colors always serialize lowercase, including this RGB.
export const AUTO = "#a0D0Ef";
const presets = {
  restaurant:"#1a6150", detailing:"#34455e", hotel:"#1c4372",
  beauty:"#a05376", retail:"#207252", fitness:"#b95230",
  clinic:"#127f88", universal:"#536786"
};
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
const hex=rgb=>"#"+rgb.map(x=>Math.round(x).toString(16).padStart(2,"0")).join("");
const rgb=value=>value.slice(1).match(/../g).map(x=>parseInt(x,16));
const mix=(a,b,t)=>a.map((v,i)=>v*(1-t)+b[i]*t);
export function dominant(pixels){
  // Skip transparent margins, black/white backdrops and compression noise.
  const bins=new Map();
  let total=0, colorful=0;
  for(let i=0;i<pixels.length;i+=4){
    const r=pixels[i],g=pixels[i+1],b=pixels[i+2],a=pixels[i+3]/255;
    if(a<.4) continue;
    total++;
    const hi=Math.max(r,g,b),lo=Math.min(r,g,b),range=hi-lo;
    if(hi<36 || lo>226 || range<22 || range/hi<.14)continue;
    colorful++;
    const hue=hi===r?(g-b)/range:hi===g?2+(b-r)/range:4+(r-g)/range;
    const key=(Math.round(hue*4)+24)%24;
    const weight=a*(.45+range/255);
    const bin=bins.get(key)||[0,0,0,0];
    bin[0]+=r*weight;bin[1]+=g*weight;bin[2]+=b*weight;bin[3]+=weight;
    bins.set(key,bin);
  }
  if(!bins.size||colorful<total*.012)return null;
  let best=[0,0,0,0];
  for(const [key,bin] of bins){
    const combined=[...bin];
    for(const neighbor of [(key+23)%24,(key+1)%24]){
      const other=bins.get(neighbor);
      if(other)for(let i=0;i<4;i++)combined[i]+=other[i];
    }
    if(combined[3]>best[3])best=combined;
  }
  return hex(best.slice(0,3).map(x=>x/best[3]));
}
export function sample(image){
  try{
    const canvas=document.createElement("canvas");
    canvas.width=canvas.height=40;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});
    ctx.drawImage(image,0,0,40,40);
    const pixels=ctx.getImageData(0,0,40,40).data;
    let visible=0,brightness=0;
    for(let i=0;i<pixels.length;i+=4){
      if(pixels[i+3]<100)continue;
      brightness+=pixels[i]*.3+pixels[i+1]*.59+pixels[i+2]*.11;
      visible++;
    }
    // Light marks on transparent backgrounds need a dark backing.
    image.style.backgroundColor=visible&&brightness/visible>170?"var(--ink)":"#fff";
    return dominant(pixels);
  }catch{return null}
}
export function palette(type,accent,detected,light=true){
  const auto=accent===AUTO||!/^#[0-9a-f]{6}$/i.test(accent);
  const base=auto?(detected||presets[type]||presets.universal):accent;
  const color=rgb(base);
  const min=Math.min(...color),max=Math.max(...color);
  const saturation=clamp((max-min)/Math.max(1,max)*1.3,0,1);
  const tone=level=>color.map(v=>level*(1-saturation*(max-v)/Math.max(1,max-min)*.78));
  const shade=(level,fade=0)=>hex(mix(tone(level),[level,level,level],fade));
  const tint=(level,depth)=>hex(mix([level,level,level],tone(level),depth));
  const dark=shade(56,.08),pale=tint(246,.23);
  const line=auto&&(!detected||type==="restaurant")?"#e2c28b":tint(248,.44);
  return {base,auto,vars:{
    "--hero":"radial-gradient(ellipse at 50% 0,"+shade(88,.2)+",transparent 85%),linear-gradient(115deg,"+shade(53,.08)+","+shade(34)+")",
    "--ink":dark,"--gold":line,"--wave":line,"--brand":light?shade(101):pale,
    "--button":light?shade(87,.08):pale,"--on-button":light?"#ffffff":dark,
    "--page-bg":light?tint(237,.044):shade(23,.42),"--shell-bg":light?tint(248,.018):shade(29,.48),
    "--card-bg":light?"#ffffff":shade(41,.54),"--card-hover":light?tint(250,.02):shade(51,.6),
    "--input-bg":light?tint(244,.026):shade(32,.55),"--text-primary":light?shade(45,.34):"#f6f7f7",
    "--text-secondary":light?shade(103,.76):tint(200,.11),"--text-muted":light?shade(109,.8):tint(188,.12),
    "--modal-sub":light?shade(103,.76):tint(200,.11),
    "--accent":light?shade(116):tint(237,.46),"--accent-soft":light?tint(247,.088):shade(61,.45),
    "--accent-border":line,"--accent-contrast":light?"#ffffff":dark
  }};
}
export function paint(target,scheme){
  for(const [name,value] of Object.entries(scheme.vars))target.style.setProperty(name,value);
}

// Read the existing image after decoding. For external logos try CORS first,
// then display the original without reading pixels if its host blocks access.
const logos=new WeakMap();
export function bindLogo(img,src,onChange){
  const old=logos.get(img);
  if(old && old.src===src){old.notify=onChange;onChange(old.visible,old.color);return}
  const state={src,visible:false,color:null,notify:onChange};
  logos.set(img,state);
  img.onload=img.onerror=null;
  img.style.backgroundColor="";
  img.removeAttribute("src");
  img.removeAttribute("crossorigin");
  onChange(false,null);
  if(!src)return;
  let remote=false;
  try{
    const url=new URL(src,location.href);
    if(!["http:","https:","data:","blob:"].includes(url.protocol))return;
    remote=url.protocol.startsWith("http")&&url.origin!==location.origin;
  }catch{return}
  if(remote)img.crossOrigin="anonymous";
  img.onload=()=>{
    if(logos.get(img)!==state)return;
    state.visible=true;
    state.color=sample(img);
    state.notify(true,state.color);
  };
  img.onerror=()=>{
    if(logos.get(img)!==state)return;
    if(remote){
      remote=false;
      img.removeAttribute("crossorigin");
      img.src=src;return;
    }
    state.notify(false,null);
  };
  img.src=src;
}

// The public profile currently has one Firestore image string. Upgrade only
// profiles with an optional cover, retaining raw legacy logos on removal.
const mediaTag="nfc-media-v1:";
const validCover=photo=>typeof photo==="string"&&photo.length<=82000&&/^data:image\/(?:webp|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(photo);
export function unpackImages(value){
  const raw=typeof value==="string"?value:"";
  if(!raw.startsWith(mediaTag))return {logo:raw,cover:""};
  try{
    const {logo,cover}=JSON.parse(raw.slice(mediaTag.length));
    return {logo:typeof logo==="string"?logo:"",cover:validCover(cover)?cover:""};
  }catch{return {logo:"",cover:""}}
}
export function packImages(logo,cover){
  if(!cover)return logo;
  if(!validCover(cover))throw new Error("invalid-cover");
  return mediaTag+JSON.stringify({logo,cover});
}
export function applyCover(target,photo){
  const active=validCover(photo);
  target.classList.toggle("photo-cover",active);
  target.style.setProperty("--cover",active?'url("'+photo+'")':"none");
}
