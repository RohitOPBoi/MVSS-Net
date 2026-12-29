import {initOptic} from './optic.js'
import {initFusion} from './fusion.js'
import {initResults} from './results.js'

const $=s=>document.querySelector(s)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
initOptic($('#evidence'))
initFusion($('#method'))
initResults($('#results'))

// The final cover frame shares a viewport with the beginning of Evidence.
const cover=$('#cover'), stage=$('.splash'), art=$('.photo-art')
const gsap=window.gsap
gsap.registerPlugin(ScrollTrigger)
const match=gsap.matchMedia()
match.add('(prefers-reduced-motion: no-preference)',()=>{
  const cta=$('.cover-copy')
  // Cross the gutters with a diagonal ink cut as each new chapter arrives.
  for(const selector of ['#method','#results']){
    const divider=document.createElement('div')
    divider.className='ink-cut'
    divider.setAttribute('aria-hidden','true')
    $(selector).prepend(divider)
    gsap.fromTo(divider,{scaleX:0,skewY:-5},{scaleX:1,skewY:0,ease:'power2.out',
      scrollTrigger:{trigger:selector,start:'top bottom',end:'top 35%',scrub:true}})
  }
  const load=gsap.timeline({defaults:{ease:'power4.out'}})
    .from('.cover-copy h1 span',{xPercent:-55,rotation:-8,opacity:0,stagger:.11,duration:.82})
    .from('.cover-copy h1 b',{scale:2.4,opacity:0,duration:.33},.42)
    .from('.serial,.start,.cover-copy p',{y:30,opacity:0,stagger:.065,duration:.55},.29)
  const frames=$('.exposure b'), scale=$('.ticks')
  const tl=gsap.timeline({defaults:{ease:'power3.inOut'},
    scrollTrigger:{trigger:cover,start:'top top',end:'bottom bottom',scrub:.23,
      invalidateOnRefresh:true,onUpdate:({progress:p})=>{
        stage.style.pointerEvents=p>.92?'none':'auto'
        stage.inert=p>.92
        frames.textContent=String(1+Math.round(23*p)).padStart(3,'0')
        scale.style.setProperty('--advance',p*100+'%')
      }}})
  tl.to(cta,{duration:1.25,xPercent:-100,rotation:-11,opacity:0,ease:'power3.in'},0)
    .to(art,{scale:1.26,duration:1.05,ease:'sine.in'},0)
    .to(art,{scale:6.4,x:()=>innerWidth*.5-art.offsetLeft-art.offsetWidth*.617,y:()=>innerHeight*.5-art.parentElement.offsetTop-art.offsetTop-art.offsetHeight*.709,duration:1.36,ease:'power3.in'},1.05)
    .to('.focus span',{rotation:140,scale:1.4,opacity:0,duration:1.2},.57)
    .to('.footline',{yPercent:105,duration:.55},1.75)
    .to('.shutter div',{scaleY:1,duration:.47},1.85)
    .fromTo('.shutter b',{autoAlpha:0,scale:2,rotation:8},{autoAlpha:1,scale:1,rotation:-10,duration:.35,ease:'expo.out'},2.17)
    .to('.shutter b',{scale:.4,autoAlpha:0,duration:.24},2.56)
    .set('.poster',{autoAlpha:0},2.34)
    .set('.strip',{autoAlpha:1},2.34)
    .to('.shutter div',{scaleY:0,duration:.54},2.46)
    .from('.strip-one div',{scale:1.38,xPercent:9,duration:1.9,ease:'power3.out'},2.38)
    .from('.beat-one',{scale:2,rotation:-17,opacity:0,duration:.5,ease:'back.out(1.2)'},2.75)
    .from('.strip-two',{xPercent:-105,duration:1.07},3.04)
    .from('.beat-two',{xPercent:190,duration:.74,ease:'power3.out'},3.88)
    .from('.strip-three',{xPercent:103,duration:.97},4.12)
    .from('.beat-three',{scale:1.7,opacity:0,duration:.65,ease:'expo.out'},5.02)
    .to('.strip-one,.beat-one',{xPercent:110,duration:.94},6.12)
    .to('.strip-two,.beat-two',{xPercent:-110,duration:.96},6.25)
    .to('.strip-three,.beat-three',{yPercent:108,duration:1},6.44)
    .to('.strip',{autoAlpha:0,duration:.34},7.26)
  return ()=>{stage.inert=false;stage.style.pointerEvents='auto';load.kill();document.querySelectorAll('.ink-cut').forEach(el=>el.remove())}
})
const nav=Array.from(document.querySelectorAll('.mast nav a'))
const entries=nav.map(link=>$(link.hash))
let waiting=false
function progress(){
 waiting=false
 const index=entries.findLastIndex(el=>el.getBoundingClientRect().top<=innerHeight*.35)
 nav.forEach((link,i)=>{if(index===i)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})
 $('.read-line').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')'
}
function update(){if(!waiting){waiting=true;requestAnimationFrame(progress)}}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
document.fonts.ready.then(()=>{ScrollTrigger.refresh();update()})
function jump(anchor){
 const el=$(anchor)
 window.scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:motion.matches?'instant':'smooth'})
 history.replaceState(null,'',anchor)
}
for(const link of document.querySelectorAll('a[href^="#"]')){
 link.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.defaultPrevented)return
   e.preventDefault();if(link.matches('.start'))begin();else jump(link.hash)
 })
}
// Let a single click play the panels at reading speed. Any navigation
// input immediately hands scroll position back to the reader.
let journey
function interrupt(){journey?.kill();journey=null}
for(const type of ['wheel','touchstart','pointerdown','keydown'])
  addEventListener(type,interrupt,{passive:true})
function begin(){
 interrupt()
 if(motion.matches)return jump('#evidence')
 const distance=cover.offsetHeight-stage.offsetHeight
 const cursor={y:window.scrollY}
 journey=gsap.timeline({onUpdate:()=>window.scrollTo(0,cursor.y),onComplete:()=>{
   history.replaceState(null,'','#evidence')
   journey=null
 }})
 .to(cursor,{y:distance*.32,duration:1.06,ease:'power2.in'})
 .to(cursor,{y:distance*.76,duration:1.7,ease:'power1.out'})
 .to(cursor,{y:distance,duration:.82,ease:'sine.inOut'},'+=.55')
}
$('.focus').onclick=$('.scroll-cue').onclick=begin
window.addEventListener('load',()=>{
 ScrollTrigger.refresh()
 if(location.hash&&entries.some(el=>'#'+el.id===location.hash))$(location.hash).scrollIntoView()
 progress()
})

