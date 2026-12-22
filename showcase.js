// Isolated sales sample. No customer profiles, accounts or analytics.
export function demo(){
 const categories=[
   ["Таңғы ас","Круассан","Сырники","Шакшука","Авокадо-тост"],
   ["Кофе","Эспрессо","Американо","Капучино","Флет уайт","Латте"],
   ["Десерт","Медовик","Чизкейк","Тирамису","Брауни"]
 ].map(([name,...items],i)=>({name,items:items.map((name,j)=>({name,price:[1500,850,1200][i]+j*200}))}));
 const svg=(w,h,content)=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+content+'</svg>');
 const stamp='<g stroke="#cfac68" stroke-width="2.3" fill="none"><circle cx="80" cy="80" r="71"/><path d="M28 97l37-47 39 47M76 89l18-24 36 32M50 70l15-5 11 5M39 104h81m-62 8h43"/><circle cx="102" cy="48" r="9"/></g>';
 const pages=categories.map(({name,items},i)=>svg(700,900,
   '<rect width="700" height="900" fill="#fcf7eb"/><rect x="22" y="22" width="656" height="856" fill="none" stroke="#c3a467" stroke-width="2"/><g transform="translate(270 65)">'+stamp+'</g><g fill="#123c36" text-anchor="middle" x="350"><text x="350" y="270" font-family="serif" font-size="24" letter-spacing="7">TAU COFFEE</text><text x="350" y="376" font-size="54">'+name+'</text></g><g font-family="sans-serif" font-size="29" fill="#143d37">'+items.map(({name,price},j)=>'<g transform="translate(78 '+(460+66*j)+')"><text>'+name+'</text><text text-anchor="end" x="544">'+price+' ₸</text><path d="M0 20H544" stroke="#ded3bc"/></g>').join("")+'</g><text x="350" y="843" font-size="21" text-anchor="middle" fill="#927645">ASTANA   /   0'+(i+1)+'</text>'));
 return {status:"demo",data:{blocks:{showWhatsapp:!location.search.endsWith("&social=pair")},type:"restaurant",name:"TAU COFFEE",subtitle:"Astana · Coffee & Bakery",accent:"#a0D0Ef",logo:svg(160,160,'<rect width="160" height="160" fill="#10362f"/>'+stamp),bonusText:"",gisUrl:"https://2gis.kz/astana",whatsapp:"77000000000",instagramUrl:"https://www.instagram.com/",tiktokUrl:"https://www.tiktok.com/",wifiName:"Tau Guest",wifiPass:"tau-demo",businessHours:"08:00 – 22:00",menuCatalog:JSON.stringify(categories),demoPages:pages}};
}
