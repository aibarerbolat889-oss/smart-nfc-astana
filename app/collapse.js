// Measure once per layout change. Scroll frames never read item geometry.
export function collapse(header, sheet, {logo, controls, lines, overlap=26, breakpoint=939}) {
 const mobile=matchMedia(`(max-width: ${breakpoint}px)`)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const pin=document.createElement('div')
 const container=header.parentElement
 let frame=0, geometry, active=false
 const clamp=t=>Math.max(0,Math.min(1,t))
 const pos=(el,x,y,scale=1)=>{el.style.transform=`translate3d(${x}px,${y}px,0) scale(${scale})`}
 const items=[logo,...lines]
 function paint(){
 frame=0
 if(!active||!geometry)return
 const {inset,compact,expanded,delta,rows,mark,scale,top}=geometry
 const p=clamp((scrollY-top)/120)
 const opacity=clamp(1-p*2.4)
 controls.style.opacity=opacity
 controls.style.pointerEvents=opacity===0?'none':''
 controls.inert=opacity===0
 pos(controls,0,-16*p)
 // Lead with the logo, so the two bounding boxes never cross.
 const left=1-(1-p)**3
 const z=1+(44/mark.w-1)*p
 pos(logo,(18-mark.x)*left,(inset+(compact-inset-44)/2-mark.y)*p,z)
 const textProgress=p*(.52+.48*p)
 for(const r of rows){
 pos(r.el,(74-r.x)*p,(r.to-r.y)*textProgress,1+(scale-1)*p)
 }
 const edge=expanded-overlap-(expanded-overlap-compact)*textProgress
 header.style.clipPath=`inset(0 0 ${Math.max(0,expanded-edge)}px 0)`
 // The sheet moves with the lower edge, then continues at normal scroll speed.
 pos(sheet,0,delta*(1-textProgress)+120*(p-textProgress))
 sheet.style.setProperty('--lip',overlap*(1-p)+'px')
 }
 function queue(){if(!frame)frame=requestAnimationFrame(paint)}
 function reset(){
 active=false
 cancelAnimationFrame(frame);frame=0
 if(pin.isConnected){pin.before(header);pin.remove()}
 header.classList.remove('fold-head');sheet.classList.remove('fold-sheet')
 container.classList.remove('fold-root')
 for(const el of [...items,controls,sheet])el.style.removeProperty('transform')
 for(const key of ['--lip','--head-height','--head-bg'])sheet.style.removeProperty(key)
 header.style.removeProperty('clip-path');controls.style.removeProperty('opacity');controls.style.removeProperty('pointer-events');controls.inert=false
 }
 function measure(){
 if(!mobile.matches||reduced.matches){reset();return}
 if(!active){
 active=true
 pin.className='fold-pin';header.before(pin);pin.append(header)
 header.classList.add('fold-head');sheet.classList.add('fold-sheet');container.classList.add('fold-root')
 }
 for(const item of items)item.style.transform='none'
 const rect=header.getBoundingClientRect()
 const box=el=>{const r=el.getBoundingClientRect();return {el,x:r.x-rect.x,y:r.y-rect.y,w:r.width,h:r.height}}
 const rows=lines.map(box).filter(r=>r.h&&r.w),mark=box(logo)
 if(!mark.w||!rect.width)return
 const inset=parseFloat(getComputedStyle(pin).paddingTop)||0
 const width=rect.width-74-16
 const scale=Math.min(.76,width/Math.max(1,...rows.map(r=>r.w)))
 const height=rows.reduce((h,r)=>h+r.h*scale,0)+Math.max(0,rows.length-1)*3
 const compact=inset+Math.max(72,Math.ceil(height)+20)
 let y=inset+(compact-inset-height)/2
 for(const r of rows){r.to=y;y+=r.h*scale+3}
 const expanded=rect.height
 const delta=expanded-overlap-compact-120
 pin.style.height=compact+'px'
 sheet.style.setProperty('--head-height',expanded+'px')
 sheet.style.setProperty('--head-bg',getComputedStyle(header).background)
 geometry={compact,expanded,inset,delta,mark,scale,rows,top:Math.max(0,container.getBoundingClientRect().top+scrollY)}
 cancelAnimationFrame(frame);paint()
 }
 const observer=new ResizeObserver(measure)
 for(const el of [header,...items])observer.observe(el)
 mobile.addEventListener('change',measure);reduced.addEventListener('change',measure)
 window.addEventListener('scroll',queue,{passive:true})
 window.addEventListener('resize',measure,{passive:true})
 measure()
 return ()=>{observer.disconnect();mobile.removeEventListener('change',measure);reduced.removeEventListener('change',measure);removeEventListener('resize',measure);removeEventListener('scroll',queue);reset()}
}
export function classicHeader(){
 const q=s=>document.querySelector(s),header=q('.header-backdrop')
 if(header&&!q('.profile-unavailable'))return collapse(header,q('.curved-sheet'),{
 logo:q('#ui-logo-img').parentElement,controls:q('.header-controls'),lines:['#ui-name','#ui-name-sub','#ui-subtitle'].map(q)})
}

