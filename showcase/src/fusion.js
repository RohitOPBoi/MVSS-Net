// Both eyes are editorial drawings. The final panel uses the notebook's saved PNG.
function eye(side) {
  const id = 'mf-' + side
  const strokes = Array.from({length: 59}, (_, i) => {
    const x = 30 + 9.5 * i, y = 54 - 12 * Math.sin(i * .09)
    const h = 12 + (i * 31 % 26)
    return '<path d="M' + x + ' ' + y + 'l-25 ' + h + '" stroke-width="' + (1 + i % 3) + '"/>'
  }).join('')
  const iris = Array.from({length: 86}, (_, i) => {
    const from = 35 + (i * 23 % 22), to = 70 + (i * 31 % 13)
    return '<path d="M322 ' + (173 + from) + 'V' + (173 + to) + '" transform="rotate(' + (i * 360 / 86) + ' 322 173)" stroke-width="' + (1 + i % 5) + '"/>'
  }).join('')
  const white = 'M82 128Q196 65 359 119Q455 152 519 220Q454 256 310 250Q174 237 82 128Z'
  return `<svg class="mf-eye" aria-hidden="true" viewBox="0 0 600 348" preserveAspectRatio="xMidYMid slice">
    <defs>
      <clipPath id="${id}-lid"><path d="${white}"/></clipPath>
      <pattern id="${id}-net" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(38)">
        <circle cx="3" cy="3" r="1.75" class="mf-black"/>
      </pattern>
      <linearGradient id="${id}-tone" x2="0" y2="1">
        <stop stop-color="var(--ink)" offset=".04"/><stop stop-color="var(--ink)" stop-opacity="0" offset=".75"/>
      </linearGradient>
    </defs>
    <g transform="${side === 'noise' ? 'translate(600 0) scale(-1 1)' : ''}">
      <path class="mf-skin" d="M0 0H600V348H0z"/>
      <path class="mf-pigment" d="M0 0H600V165L520 149L598 216L512 196L559 290L421 250L532 325L370 271L400 311L173 232L0 246Z"/>
      <path fill="url(#${id}-net)" d="M0 36H601V115L539 161L402 139L483 259L329 276L375 348H0Z" opacity=".54"/>
      <path class="mf-black" d="M-20 0H190L535 134L529 150L602 191L490 150L461 132Q197 31 -20 55Z"/>
      <path class="mf-skin" d="M95 5L284 31L431 98L226 26Z"/>
      <g stroke="var(--ink)" opacity=".8">${strokes}</g>
      <path class="mf-black" d="M23 88Q226 23 413 121L451 149Q280 45 23 88M340 36L560 131L491 109Z"/>
      <path class="mf-skin" d="${white}"/>
      <g clip-path="url(#${id}-lid)">
        <g class="mf-pupil">
          <circle class="mf-black" cx="322" cy="173" r="93"/>
          <circle class="mf-pigment" cx="322" cy="173" r="84"/>
          <circle fill="url(#${id}-net)" cx="322" cy="173" r="80"/>
          <g stroke="var(--ink)">${iris}</g>
          <circle class="mf-black" cx="322" cy="173" r="39"/>
          <circle cx="322" cy="173" r="54" stroke="var(--ink)" stroke-width="3" fill="none"/>
          <circle cx="322" cy="173" r="24" stroke="var(--paper)" stroke-width="1" fill="none"/>
          <path class="mf-skin" d="M282 205L288 219L310 229L288 227Z"/>
        </g>
        <path fill="url(#${id}-tone)" d="M45 82H534V232H45Z"/>
        <path class="mf-skin" d="M226 132L279 117L291 140L248 159ZM290 113L310 105L312 126L295 132Z"/>
        <circle class="mf-skin" cx="360" cy="203" r="8"/>
        <circle class="mf-skin" cx="343" cy="211" r="4"/>
        <path fill="url(#${id}-net)" d="M-3 88L281 92L169 117L216 207L199 183L225 224L147 196M416 152L532 183V224L479 217L452 192Z"/>
      </g>
      <path class="mf-black" d="M49 83L112 109L63 72L148 95L121 79L174 92Q348 58 529 231Q306 46 105 130Q194 229 299 251Q188 240 112 161L55 143L88 144L28 111L74 121L20 75L88 112Z"/>
      <path class="mf-black" d="M114 140Q224 221 268 231Q156 194 114 140M350 251Q423 248 513 219L521 226L560 226L511 234Q426 249 350 251M355 257L408 257L375 260L386 268ZM470 252L507 244L514 274L500 255Z"/>
      <path class="mf-black" d="M0 0H57L159 211L69 82L147 266L61 164L117 299L-1 203ZM0 235L94 348H0Z"/>
      <path class="mf-pigment" d="M34 54L84 180L41 106ZM0 85L50 210L0 158ZM452 265L503 252L490 261L487 284L478 266Z"/>
      <path fill="url(#${id}-net)" d="M163 259L357 295L252 284L309 343L136 317Z"/>
      <path class="mf-black" d="M177 228L246 266L213 251L224 266ZM505 285L542 309L495 270ZM509 83L579 0H600L580 73L592 21L546 123L562 66L522 117L545 63Z"/>
    </g>
  </svg>`
}

function rays(){
  const paths = Array.from({length:162}, (_,i) => {
    const d = 412 + i*71%329, x=1200
    return '<path transform="rotate('+i*360/162+')" d="M'+d+' 0L'+x+' -'+(i%11+1)+'V'+(i%6+1)+'Z"/>'
  }).join('')
  return '<svg class="mf-rays" aria-hidden="true" viewBox="-750 -400 1500 800" preserveAspectRatio="none"><g>'+paths+'</g></svg>'
}

const states = [
  ['Two ways of seeing','One photograph. Two questions.','Do the boundaries line up? Does the noise belong? Follow both paths, or choose an eye to inspect it.'],
  ['The edge branch','Look at the boundaries.','At several scales, Sobel filters emphasize changes in the image features. The edge branch learns where an edited region might begin or end.'],
  ['The noise branch','Look beneath the picture.','A constrained filter suppresses the scene’s content. A second network examines the residual noise for inconsistencies.'],
  ['Feature fusion','The two views converge.','MVSS-Net combines edge-aware and noise features. In the saved prediction, brighter pixels indicate stronger responses around the fox and the reflection.']
]
const clamp = x => Math.max(0,Math.min(1,x))
function ease(a,b,p){
  const t = clamp((p-a)/(b-a))
  return t*t*(3-2*t)
}

export function initFusion(root){
  root.innerHTML = `
    <div class="mf-page">
      ${rays()}
      <div class="mf-kicker"><span>02 &nbsp;/&nbsp; Method</span><i></i><span lang="ja">二つの視点</span></div>
      <h2 class="mf-title"><span>Two ways</span> <em>of seeing</em></h2>
      <div class="mf-stage">
        <button type="button" class="mf-window mf-left" aria-label="Inspect the edge branch">
          ${eye('edge')}<span class="mf-sticker"><small>A</small> Edges</span>
        </button>
        <button type="button" class="mf-window mf-right" aria-label="Inspect the noise branch">
          ${eye('noise')}<span class="mf-sticker"><small>B</small> Noise</span>
        </button>
        <div class="mf-proof">
          <button type="button" aria-label="Compare saved prediction with the original input" aria-pressed="false">
            <img src="assets/map.png" alt="MVSS-Net prediction on the foxes by water">
            <img class="mf-origin" src="assets/fox.png" alt="Foxes by water">
            <span>View input ↔</span>
          </button>
        </div>
      </div>
      <div class="mf-legend">Branch illustrations</div>
      <div class="mf-story">
        <div class="mf-copy">
          <strong></strong><p></p>
        </div>
        <div class="mf-steps" role="group" aria-label="Model explanation">
          ${['Both','Edges','Noise','Fusion'].map((n,i)=>'<button type="button" aria-label="'+states[i][0]+'">'+n+'</button>').join('')}
        </div>
      </div>
    </div>`
  const get = s=>root.querySelector('.mf-'+s)
  const page=get('page'), left=get('left'),right=get('right'),proof=get('proof')
  const steps=Array.from(get('steps').children),copy=get('copy'),title=get('title')
  const compare=proof.querySelector('button')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const narrow=matchMedia('(max-width: 680px)')
  let current=-1,frame=0
  function activate(i){
    if(i===current)return
    current=i
    steps.forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
    get('legend').textContent=i===3?'Notebook output  /  384 × 256':'Branch illustrations'
    copy.querySelector('strong').textContent=states[i][1]
    copy.querySelector('p').textContent=states[i][2]
    if(!reduced.matches)copy.animate([
      {opacity:.1, transform:'translateY(9px)',clipPath:'inset(0 55% 0 0)'},
      {opacity:1, transform:'none',clipPath:'inset(0 0 0 0)'}
    ],{duration:410,easing:'cubic-bezier(.14,.82,.14,1)'})
    proof.inert=i!==3
    left.inert=right.inert=i===3
    if(i!==3)compare.setAttribute('aria-pressed','false')
    compare.querySelector('span').textContent='View input ↔'
  }
  function draw(p,entrance=1){
    const edge=ease(.06,.22,p)-ease(.32,.52,p)
    const noise=ease(.32,.52,p)-ease(.58,.7,p)
    const split=ease(.035,.19,p)-ease(.63,.78,p)
    const merge=ease(.66,.835,p)
    const finish=ease(.75,.90,p)
    const mobile=narrow.matches
    const step=p<.13?0:p<.43?1:p<.786?2:3
    activate(step)
    const bias=edge-noise
    // A pair of independent paper panels, then one shared image plane.
    for(const [side,el] of [[-1,left],[1,right]]){
      const focus=side===-1?edge:noise
      const scale=1-.31*split+.51*focus-.58*merge
      const pos=side*(50+1.7*split-50*merge)+(mobile?0:11*bias)
      const angle=side*(-4*split+4.7*focus+12*merge)
      el.style.transform=mobile?
        'translate(-50%,'+(-50+pos)+'%) rotate('+angle+'deg) scale('+scale+')':
        'translate('+(-50+pos)+'%,-50%) rotate('+angle+'deg) scale('+scale+')'
      el.style.zIndex=focus>.48?2:1
      el.style.opacity=(1-ease(.73,.823,p))*(1-.56*(split-focus))
      el.style.setProperty('--mf-flare',focus)
    }
    const reveal = ease(.22,.96,entrance)
    const aperture = ease(.54,1,entrance)
    title.style.setProperty('--mf-shift', (Math.abs(bias)*1.1+42*(1-reveal))+'vw')
    title.style.opacity=.25+.75*reveal
    get('stage').style.clipPath=aperture<1?'inset('+((1-aperture)*49.7)+'% 0)':'none'
    proof.style.transform='scale('+(0.48+.52*finish)+') rotate('+(-6+6*finish)+'deg)'
    proof.style.clipPath='inset('+((1-finish)*49)+'% 0)'
    proof.style.opacity=ease(.75,.8,p)
    get('rays').style.transform='scale('+(1+.19*Math.abs(bias)-.23*merge)+') rotate('+bias*4+'deg)'
  }
  function metrics(){
    return {rect:root.getBoundingClientRect(),span:Math.max(1,root.offsetHeight-page.offsetHeight)}
  }
  function update(){
    frame=0
    if(reduced.matches)return
    const {rect,span}=metrics()
    if(rect.top>innerHeight||rect.bottom<0)return
    draw(clamp(-rect.top/span),clamp(1-rect.top/innerHeight))
  }
  function request(){
    if(!frame)frame=requestAnimationFrame(update)
  }
  function navigate(i){
    const progress=[.005,.255,.555,.94][i]
    if(reduced.matches){draw(progress);return}
    const {rect,span}=metrics()
    window.scrollTo({top:window.scrollY+rect.top+span*progress,behavior:'smooth'})
  }
  steps.forEach((btn,i)=>btn.onclick=()=>navigate(i))
  left.onclick=()=>navigate(1)
  right.onclick=()=>navigate(2)
  compare.onclick=()=>{
    const show=compare.getAttribute('aria-pressed')!=='true'
    compare.setAttribute('aria-pressed',show)
    compare.querySelector('span').textContent=show?'View prediction ↔':'View input ↔'
  }
  page.addEventListener('pointermove', e=>{
    if(reduced.matches||e.pointerType==='touch'||current===3)return
    const r=page.getBoundingClientRect()
    page.style.setProperty('--mf-look',((e.clientX-r.left)/r.width-.5)*36+'px')
    page.style.setProperty('--mf-sight',((e.clientY-r.top)/r.height-.5)*24+'px')
  })
  page.addEventListener('pointerleave',()=>{
    page.style.removeProperty('--mf-look');page.style.removeProperty('--mf-sight')
  })
  function init(){draw(0);request()}
  reduced.addEventListener('change',init)
  narrow.addEventListener('change',init)
  window.addEventListener('scroll',request,{passive:true})
  window.addEventListener('resize',request)
  init()
}

