// The lens samples only the archived photograph, soft prediction, or annotation.
const cases = [
  { name: 'Foxes', file: 'fox', prediction: 'map', alt: 'Two foxes and their reflections by the water' },
  { name: 'Courtyard', file: 'court', prediction: 'control', alt: 'A crowd passing through a historic courtyard' }
]
const modes = ['Detail', 'Prediction', 'Annotation']
const clamp = v => Math.max(0, Math.min(1, v))
function smooth(v, a, b) {
  const t = clamp((v-a)/(b-a))
  return t*t*(3-2*t)
}
const src = file => new URL('../assets/' + file + '.png', import.meta.url).href

export function initOptic(root) {
  root.innerHTML = `
    <div class="op-scene">
      <div class="op-dots"></div>
      <div class="op-swipe" aria-hidden="true"></div>
      <div class="op-ink" aria-hidden="true"></div>
      <div class="op-info">
        <div class="op-kicker"><b>01</b> Evidence <i></i></div>
        <h2><span>What did</span> <span>you <em>miss?</em></span></h2>
        <div class="op-console">
          <div role="group" aria-label="Choose a case" class="op-cases">
            ${cases.map((item,i)=>`<button type="button" data-case="${i}"><img src="${src(item.file)}" alt="">${item.name}</button>`).join('')}
          </div>
          <div class="op-row" role="group" aria-label="View through magnifying glass">
            ${modes.map((m,i)=>`<button type="button" data-mode="${i}">${m}</button>`).join('')}
          </div>
          <p class="op-caption" aria-live="polite"></p>
        </div>
      </div>
      <div class="op-dock">
        <div class="op-frame" role="button" tabindex="0" aria-pressed="false" aria-label="Image inspection lens" aria-describedby="op-help">
          <img draggable="false" class="op-photo" alt="">
          <div class="op-speed" aria-hidden="true"></div>
          <div class="op-lens" aria-hidden="true">
            <div class="op-grip"></div>
            <div class="op-glass"><img draggable="false" alt=""></div>
          </div>
          <div class="op-scale" aria-hidden="true"></div>
        </div>
        <div class="op-readout">
          <span class="op-location"></span>
          <span class="op-status"></span>
        </div>
        <p id="op-help">Move or use arrow keys to inspect. Tap or press Enter to pin.</p>
      </div>
      <button type="button" class="op-enter">Inspect now <span>↓</span></button>
    </div>`

  const get = selector => root.querySelector(selector)
  const scene = get('.op-scene'), dock = get('.op-dock'), frame = get('.op-frame')
  const lens = get('.op-lens'), glass = get('.op-glass'), magnified = get('.op-glass img')
  const jump = get('.op-enter'), info = get('.op-info')
  const photo = get('.op-photo'), caption = get('.op-caption')
  const coords = get('.op-location'), status = get('.op-status')
  const caseButtons = Array.from(root.querySelectorAll('[data-case]'))
  const modesButtons = Array.from(root.querySelectorAll('[data-mode]'))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let current = 0, mode = 0, pinned = false, press
  let x = .5, y = .5, tx = .5, ty = .5
  let dirty = true, raf, previous = 0, active = false, progress = 0
  let dockWidth, dockHeight, sw, sh, size, width, height

  function dimensions() {
    sw = scene.clientWidth; sh = scene.clientHeight
    dockWidth = dock.clientWidth; dockHeight = dock.clientHeight
    size = lens.offsetWidth
    dirty = true
  }
  function setPin(on) {
    pinned = on
    frame.classList.toggle('op-pinned', pinned)
    frame.setAttribute('aria-pressed', String(on))
    status.textContent = on ? 'Pinned · Tap to release' : '2× · Live lens'
  }
  function refresh() {
    const item = cases[current]
    photo.src = src(item.file); photo.alt = item.alt
    magnified.src = src([item.file, item.prediction, 'truth'][mode])
    caseButtons.forEach((b,i) => b.setAttribute('aria-pressed', String(current === i)))
    modesButtons.forEach((b,i) => b.setAttribute('aria-pressed', String(mode === i)))
    modesButtons[2].disabled = current === 1
    caption.textContent = [
      current ? 'The notebook labels this scene authentic. See what the model picks up without a reference mask.' :
        'Original MVSS-Net example. Study the foxes and the reflections. Pin a detail, then switch the lens to compare the evidence.',
      current ? 'Faint responses appear even in this authentic scene. No reference mask accompanies this image.' :
        'Brighter pixels mark stronger responses in the saved model prediction. Compare them with the annotation.',
      'The reference mask marks the fox on the right and the reflection on the lower left in white.'
    ][mode]
    if (active && !reduced.matches) glass.animate([
      {filter:'blur(6px)', transform:'scale(.88)'}, {filter:'blur(0)', transform:'scale(1)'}
    ], {duration:380, easing:'cubic-bezier(.15,.84,.25,1.2)'})
    wake()
  }
  caseButtons.forEach((b,i) => b.onclick = () => {
    if (current === i) return
    current = i
    if (current && mode === 2) mode = 1
    tx = ty = .5; setPin(false); refresh()
  })
  modesButtons.forEach((b,i) => b.onclick = () => {
    if (mode === i) return
    if (!current && !pinned && i && tx === .5 && ty === .5) {
      // Start near the right-hand boundary so the map has a visible edge.
      tx = .77; ty = .44
    }
    mode = i; refresh()
  })
  function point(event) {
    const r = frame.getBoundingClientRect()
    tx = clamp((event.clientX-r.left)/r.width)
    ty = clamp((event.clientY-r.top)/r.height)
    wake()
  }
  frame.onpointermove = e => {
    if (!active || (!press && pinned)) return
    if (press && Math.hypot(e.clientX-press.x,e.clientY-press.y) > 5) press.dragged = true
    if (!pinned || press?.dragged) point(e)
  }
  frame.onpointerdown = e => {
    if (!active || !e.isPrimary) return
    press = {x:e.clientX, y:e.clientY, dragged:false}
    frame.setPointerCapture(e.pointerId)
    if (!pinned) point(e)
  }
  frame.onpointerup = e => {
    if (!press || !e.isPrimary) return
    if (press.dragged) setPin(true)
    else setPin(!pinned)
    press = null
  }
  frame.onpointercancel = () => { press = null }
  frame.onkeydown = e => {
    const delta = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]}[e.key]
    if (delta) {
      e.preventDefault()
      tx = clamp(tx + delta[0]*(e.shiftKey ? 1 : 10)/384)
      ty = clamp(ty + delta[1]*(e.shiftKey ? 1 : 10)/256)
      wake()
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); setPin(!pinned)
    } else if (e.key === 'Escape') setPin(false)
  }
  jump.onclick = () => {
    root.ownerDocument.defaultView.scrollTo({
      top: scrollY + root.getBoundingClientRect().top + .79*(root.offsetHeight - scene.offsetHeight),
      behavior: reduced.matches ? 'instant' : 'smooth'
    })
  }
  const css = (name,value) => scene.style.setProperty('--op-'+name,value)
  function scrollState() {
    dirty = false
    const r = root.getBoundingClientRect()
    if ((r.bottom < 0 || r.top > sh) && sh > 0 && width) return false
    progress = reduced.matches ? 1 : clamp(-r.top / Math.max(1, r.height-sh))
    const p = progress
    const shrink = 1-smooth(p,.25,.68)
    const blink = smooth(p,.05,.27)*(1-smooth(p,.27,.52))
    const title = smooth(p,.29,.55)
    const reveal = smooth(p,.48,.71)
    active = p >= .68
    info.inert = frame.inert = !active
    jump.hidden = active
    css('shrink',shrink)
    css('blink',blink)
    css('title',title)
    css('question',smooth(p,.38,.62))
    css('reveal',reveal)
    css('swipe',smooth(p,.13,.45))
    css('shade',smooth(p,.05,.27)*(1-smooth(p,.27,.57)))
    const left = dock.offsetLeft, top = dock.offsetTop
    frame.style.left = -left*shrink+'px'
    frame.style.top = -top*shrink+'px'
    width = dockWidth+(sw-dockWidth)*shrink
    height = dockHeight+(sh-dockHeight)*shrink
    frame.style.width = width+'px'
    frame.style.height = height+'px'
  }
  function render(now) {
    raf = 0
    if (dirty && scrollState() === false) return
    const k = reduced.matches ? 1 : 1-Math.exp(-Math.min(50, now-previous)/53)
    previous = now
    x += (tx-x)*k; y += (ty-y)*k
    const w = width, h = height
    const px = x*w, py = y*h
    const scale = Math.max(w/384,h/256)*2
    const iw = scale*384, ih = scale*256
    lens.style.transform = 'translate3d('+(px-size/2)+'px,'+(py-size/2)+'px,0)'
    magnified.style.width = iw+'px'; magnified.style.height = ih+'px'
    magnified.style.transform = 'translate3d('+((size-iw)/2+w-2*px)+'px,'+((size-ih)/2+h-2*py)+'px,0)'
    coords.textContent = 'X '+String(Math.round(x*383)).padStart(3,'0')+'  /  Y '+String(Math.round(y*255)).padStart(3,'0')
    if (Math.abs(x-tx)+Math.abs(y-ty) > .00005) wake()
  }
  function wake() { if (!raf) raf = requestAnimationFrame(render) }
  const update = () => { dirty = true; wake() }
  window.addEventListener('scroll', update, {passive:true})
  reduced.addEventListener('change',update)
  const measure = () => { dimensions(); wake() }
  const observer = new ResizeObserver(measure)
  observer.observe(dock); observer.observe(scene)
  dimensions(); setPin(false); refresh()
}
