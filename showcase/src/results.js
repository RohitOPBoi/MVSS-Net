// Image-level results published in the MVSS-Net README, in test-set order.
// Each pair contains the MVSS-Net and FCN rows for one training set.
const tests = ['CASIAv1plus', 'Columbia', 'COVER', 'DEFACTO-12k']
const trainingSets = ['CASIAv2', 'DEFACTO-84k']
const charts = {
  AUC: [
    [[.932, .980, .731, .573], [.769, .762, .541, .551]],
    [[.771, .563, .525, .886], [.629, .535, .543, .840]],
  ],
  F1: [
    [[.759, .802, .244, .404], [.684, .481, .180, .458]],
    [[.685, .353, .360, .799], [.561, .492, .511, .709]],
  ],
}

const repo = 'https://github.com/RohitOPBoi/MVSS-Netbbb'
const paper = 'https://arxiv.org/abs/2104.06832'

function eye() {
  const iris = Array.from({length: 62}, (_, i) =>
    '<path transform="rotate(' + i * 360 / 62 + ')" d="M-1 -82 L1 -82 0 -' + (45 + (i * 7) % 21) + 'Z"/>'
  ).join('')
  return `<svg class="r-eye" viewBox="0 0 760 292" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <pattern id="rTone" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <circle cx="3" cy="3" r="1.8" fill="currentColor"/>
      </pattern>
      <pattern id="rScratch" width="5" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <path d="M0 30L2 0 3 30" fill="currentColor"/>
      </pattern>
      <clipPath id="rWhite"><path d="M94 180 Q218 87 392 84 T672 139 Q541 257 372 251 Q205 246 94 180"/></clipPath>
    </defs>
    <path d="M-5 145L29 0H761V292H-5Z" fill="var(--paper)"/>
    <path fill="url(#rTone)" d="M-5 145L29 0H761V292H-5Z"/>
    <path fill="var(--paper)" d="M-19 233Q161 -25 581 76L721 125Q525 305 255 311L150 244Z"/>
    <path fill="currentColor" d="M0 126L208 -22H-1ZM555 -1L760 97V-1ZM614 291L760 158V291Z"/>
    <path fill="currentColor" d="M32 176C273 -83 532 58 741 47Q675 84 574 68L632 86Q342 -6 87 146L225 53Z"/>
    <path fill="url(#rScratch)" d="M0 113L248 5L125 119L326 71L151 185L0 275ZM679 98L760 112V284L526 272Z"/>
    <g class="r-shutter">
      <g clip-path="url(#rWhite)">
        <rect x="50" y="60" width="640" height="200" fill="var(--paper)"/>
        <g transform="translate(392,153)"><g class="r-iris">
          <circle r="104" fill="currentColor"/>
          <circle r="92" stroke="var(--red)" stroke-width="3"/>
          <circle r="85" fill="var(--red)"/>
          <g fill="currentColor">${iris}</g>
          <circle r="53" fill="none" stroke="currentColor" stroke-width="3"/>
          <circle r="37" fill="currentColor"/>
          <circle r="31" cx="48" cy="-36" fill="var(--paper)"/>
          <circle r="7" cx="20" cy="0" fill="var(--paper)"/>
          <path fill="var(--paper)" d="M-55 10L-51 43 -23 48 -51 50 -55 75 -58 50 -80 48 -58 43Z"/>
        </g></g>
        <path d="M74 198Q346 44 673 153L684 39H60Z" fill="url(#rTone)"/>
      </g>
      <path fill="currentColor" d="M80 181Q330 -31 639 92L707 82L661 105L755 83L664 134L609 190L639 144Q402 13 93 186L37 235Z"/>
      <path fill="currentColor" d="M68 184Q357 331 650 149Q430 340 103 204L157 215ZM128 150L200 51L146 148ZM615 95L681 42L638 112Z"/>
      <path fill="currentColor" d="M131 224Q371 324 588 207Q387 354 131 224ZM131 174L228 115L147 177Z"/>
    </g>
    <path fill="currentColor" d="M421 292L760 242V292ZM0 41L93 0H0ZM700 0L560 12L707 22Z"/>
  </svg>`
}

function segment(label, key, items) {
  return `<div class="r-control">
    <span class="r-mono">${label}</span>
    <div role="group" aria-label="${label}">${items.map((value, i) =>
      `<button type="button" data-${key}="${i}" aria-pressed="${i === 0}">${value}</button>`
    ).join('')}</div>
  </div>`
}

export function initResults(root) {
  root.innerHTML = `<div class="r-page">
    <div class="r-rubric r-mono"><span>03 / Results</span><span>ICCV 2021 · Chen et al.</span></div>
    <div class="r-mast">
      <h2><span>Can you</span> <em>trust it?</em></h2>
      <div class="r-frame">${eye()}</div>
    </div>
    <div class="r-spread">
      <div class="r-setup">
        <h3>Image-level detection</h3>
        <p>One image tells only part of the story. Change the training set to see how well each model detects edits across four test sets.</p>
        ${segment('Training set','training',trainingSets)}
        ${segment('Metric','metric',Object.keys(charts))}
        <p class="r-note" aria-live="polite"></p>
      </div>
      <div class="r-graph">
        <div class="r-legend r-mono"><span>Test set</span><strong>MVSS-Net</strong><b>FCN</b></div>
        <div role="table" aria-label="Reported image-level performance">
          ${tests.map((name,i)=>`<div role="row" class="r-row" style="--order:${i}">
            <span role="rowheader">${name}</span>
            ${['MVSS-Net','FCN'].map(model => `<div role="cell"><span class="r-readable">${model} </span><i aria-hidden="true"></i><b></b></div>`).join('')}
          </div>`).join('')}
        </div>
        <div class="r-axis r-mono"><span>0</span><span>0.5</span><span>1.0</span></div>
        <a class="r-source r-mono" href="${repo}#trained-models" target="_blank" rel="noopener">Published scores ↗</a>
      </div>
    </div>
  </div>
  <div class="r-colophon">
    <div class="r-paper">
      <span class="r-mono">Original research &nbsp; / &nbsp; ICCV 2021</span>
      <h3>Image Manipulation Detection by Multi-View Multi-Scale Supervision</h3>
      <p>Xinru Chen, Chengbo Dong, Jiaqi Ji, Juan Cao &amp; Xirong Li</p>
      <div class="r-links">
        <a href="${paper}" target="_blank" rel="noopener">Paper ↗</a>
        <a href="${repo}/blob/master/demo.ipynb" target="_blank" rel="noopener">Demo notebook ↗</a>
        <a href="${repo}" target="_blank" rel="noopener">Repository ↗</a>
      </div>
    </div>
    <a class="r-restart" href="#cover">Look again <span>↑</span></a>
  </div>`

  const query = s => root.querySelector(s)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const buttons = root.querySelectorAll('.r-control button')
  const cells = root.querySelectorAll('.r-row [role=cell]')
  let training = 0, metric = 0

  function update() {
    buttons.forEach(button => {
      const selected = button.hasAttribute('data-training')
        ? Number(button.dataset.training) === training
        : Number(button.dataset.metric) === metric
      button.setAttribute('aria-pressed', String(selected))
    })
    const scores = charts[metric ? 'F1' : 'AUC'][training]
    cells.forEach((cell, i) => {
      const value = scores[i%2][i>>1]
      cell.style.setProperty('--score', value)
      cell.querySelector('b').textContent = value.toFixed(3)
    })
    query('.r-note').textContent = metric
      ? 'F1 balances precision and recall at the paper’s threshold of 0.5. Higher is better.'
      : 'AUC measures how well a model ranks manipulated images above authentic ones across thresholds. Higher is better.'
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    training = Number(button.dataset.training ?? training)
    metric = Number(button.dataset.metric ?? metric)
    update()
  }))
  update()

  const frame = query('.r-frame')
  const iris = query('.r-iris')
  frame.addEventListener('pointermove', event => {
    if (motion.matches) return
    const box = frame.getBoundingClientRect()
    const x = (event.clientX-box.left)/box.width - .5
    const y = (event.clientY-box.top)/box.height - .5
    iris.style.transform = 'translate(' + x*135 + 'px,' + y*55 + 'px)'
  })
  frame.addEventListener('pointerleave', () => { iris.style.transform = '' })

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add('r-present')
      else if (entry.boundingClientRect.top > 0) entry.target.classList.remove('r-present')
    }
  }, {rootMargin:'0px 0px -8% 0px'})
  root.querySelectorAll('.r-mast,.r-graph,.r-colophon').forEach(el => observer.observe(el))
}


