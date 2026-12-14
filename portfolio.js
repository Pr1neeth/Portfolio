// Project keys are the public links. Keep them stable when revising the copy.
const studies = {
  bimanual: {
    video: {
      src: 'assets/media/card-handoff.mp4', poster: 'assets/media/card-handoff.webp',
      duration: '0:53', caption: 'Three Card Monte. One arm passes each card to the other, which lays it face down.'
    },
    question: 'Can two robot arms learn a card trick by watching a person demonstrate it?',
    method: 'I built a two-arm LeRobot SO-101 setup at ASU’s NICE Lab and recorded camera images and joint positions as I guided the arms. I clustered similar frames to identify stages of a task. A probabilistic automaton tracked which stages could follow each other, and a behavior cloning policy learned how to move the arms for each stage.',
    outcome: 'I evaluated the framework on recorded demonstrations and on physical arms. On the offline benchmarks, the guided policies completed more tasks than end-to-end behavior cloning. The sequence also made errors easier to locate. In a failed cube stack, I could check which placement the robot had reached.',
    tools: 'LeRobot SO-101, Python, ResNet, behavior cloning, probabilistic automata',
    images: [
      ['images/image18.png', 'Two SO-101 grippers completing a stack of three colored dice.'],
      ['images/image17.png', 'From a recorded demonstration to a sequence of subgoals and a learned controller.'],
      ['images/image19.png', 'A handoff during the Three Card Monte task.']
    ],
    resource: ['Read my thesis (PDF)', 'assets/Praneeth-Thesis.pdf']
  },
  'ev-battery-enclosure': {
    question: 'How much would a 4 mm aluminum floor bend under six battery modules, and where would the largest movement occur?',
    method: 'I modeled the tray in Fusion 360 and added three hollow ribs underneath. To isolate the floor, I left the sidewalls out of the structural model and replaced each module with a downward pressure over its footprint. I checked the support reactions against the 882.9 N load, then compared four meshes.',
    outcome: 'The outer bays moved the most. On the two finest meshes, maximum displacement changed from 0.244 to 0.234 mm, a 4.1% difference. Peak von Mises stress, however, rose 55%. I’d refine the mesh around that peak and compare stress at the same point before deciding whether to remove material.',
    tools: 'Fusion 360, static structural FEA, Python',
    images: [
      ['assets/work/ev-assembly.webp', 'Exploded view of the six-module layout. The three ribs run across the underside of the tray.'],
      ['assets/work/ev-movement-1.png', 'Fusion predicted the most movement in the two outer bays. The color scale shows total displacement in millimeters on the 402,641-element mesh.']
    ],
    resource: ['Rotate the assembly and compare all four meshes', 'assets/ev-battery-enclosure.html']
  },
  'liquid-cooling-plate-design': {
    question: 'In my first GPU cold plate simulation, the center channel carried 53% of the water. Each outer channel got just 5%. How could I get all seven closer to an equal share?',
    method: 'I modeled the plate in Fusion 360 and compared four inlet layouts on three mesh sizes in SU2. A triangular splitter diverted the jet into two neighboring channels, and tapered pockets barely changed the split. For Rev 4C, I added seven slots just before the channel entrances. I narrowed the center slot to 0.70 mm and left the others 1.60 or 1.65 mm wide.',
    outcome: 'At 0.30 L/min, the finest mesh predicted that each channel would carry 14.2–14.3% of the water. The tradeoff was a rise in pressure drop from 29.9 to 48.2 Pa. My Python model estimated a peak base temperature of 40.1 °C with the slots and 39.8 °C without them at 50 W. That difference was smaller than the change with mesh refinement. The slots balanced the flow, but I couldn’t establish a cooling benefit.',
    tools: 'Fusion 360, SU2, Python, NumPy, SciPy, Matplotlib',
    images: [
      ['assets/work/liquid-cooling-plate-design-rev4c.webp', 'Rev 4C with the lid removed. Seven short slots feed the parallel channels. Rotate the model and inspect the inlet in the interactive comparison below.'],
      ['assets/work/liquid-cooling-plate-design-slots.png', 'The narrower center slot restricts the most direct flow path. The chart compares simulated channel shares before and after adding the slots.']
    ],
    resource: ['Explore the 3D model and all 12 runs', 'assets/liquid-cooling-plate-design.html?v=rev4c']
  },
  thermalbench: {
    question: 'In an open duct, air can pass right over a heat sink. How much cooling could I gain by steering more of it between the fins?',
    method: 'I designed a duct around an 11-fin heat sink in Fusion 360. I compared the open duct with two removable baffles, one with a 31 mm opening and one with a 45 mm opening. I ran each design on three mesh sizes in SU2, then used the airflow fields in a Python thermal model with a 5 W heat load. I held inlet air at 20 °C and 0.12 m/s across all nine simulations.',
    outcome: 'On the finest mesh, the 31 mm opening directed 40% of the flow between the fins, compared with 24% for the 45 mm opening and 4% for the open duct. The smaller opening brought the predicted peak base temperature down from 36.6 °C to 32.6 °C, but nearly doubled the pressure drop. I’d test both inserts with the same fan next. The extra resistance could reduce how much air the fan actually moves.',
    tools: 'Fusion 360, SU2, Python, NumPy, SciPy, Matplotlib',
    images: [
      ['assets/work/thermalbench-assembly.png', 'The removable baffle sits upstream of the heat sink. The fan and heater outlines show where the hardware would mount.'],
      ['assets/work/thermalbench-results.png', 'Simulated air speed and temperature for all three designs. The middle column shows how much air passes through the fin channels halfway along the heat sink.']
    ],
    resource: ['Explore the CFD results', 'assets/thermalbench.html']
  },
  uav: {
    video: {
      src: 'assets/media/uav-bench.mp4', poster: 'assets/media/uav-bench.webp',
      duration: '0:13', caption: 'The blue propeller spins up on the instrumented bench.'
    },
    question: 'How can a propeller keep producing the same thrust when the air gets thinner?',
    method: 'I used an atmospheric model to relate altitude to air density, then studied the airflow around a propeller in ANSYS Fluent. I used the simulation data in a Simulink controller and built an Arduino test bench to measure the response.',
    outcome: 'The CFD model predicted 5.82 N of thrust at 6,000 rpm and 13.5 N at 12,000 rpm. On the bench, I verified that increasing propeller speed compensated for a simulated drop in air density.',
    tools: 'ANSYS Fluent, MATLAB, Simulink, Arduino, load cell instrumentation',
    images: [
      ['images/image3.jpeg', 'The instrumented propeller bench and data collection setup.'],
      ['images/image4.png', 'A view of the flow field around the propeller in ANSYS Fluent.'],
      ['images/image1.png', 'The simulated density changes and corresponding speed response.']
    ]
  },
  enclosure: {
    question: 'How do you keep a clean, even seam along a robot forearm that tapers from elbow to wrist?',
    method: 'I modeled two mating shells in Fusion 360, using lofted profiles to shape the taper. A round pin locates the halves and a slot allows for dimensional variation. Inside, I added ribs, hollow bosses and snap fits, then reviewed wall thickness and draft for injection molding.',
    outcome: 'The CAD model showed a nominal 0.30 mm seam at the elbow, midpoint and wrist. Those checks establish a design target. Measuring actual gap, flushness and warpage would require molded samples.',
    tools: 'Fusion 360, GD&T, tolerance analysis, design for manufacturing and assembly',
    images: [
      ['assets/work/forearm.jpg', 'Assembled forearm concept with a continuous longitudinal seam.'],
      ['assets/work/forearm-interior.jpg', 'Interior layout of the two shells, showing ribs and attachment points.'],
      ['assets/work/forearm-inspection.jpg', 'Inspection view with the two shell halves highlighted separately.']
    ]
  },
  fr1: {
    video: {
      src: 'assets/media/fr1-ground.mp4', poster: 'assets/media/fr1-ground.webp',
      duration: '0:13', landscape: true,
      caption: 'Recovery test on the ground. The nose cone separates near the end of the clip.'
    },
    question: 'Our three-person aerospace capstone brought mechanical design, electronics and data collection together in a single model rocket.',
    method: 'At M. S. Ramaiah University of Applied Sciences, my teammates and I took God-Speed FR-1 from a CAD model to a physical assembly. My work included the flight computer and the instruments we used to collect ground-test data.',
    outcome: 'The integrated systems responded during ground checks. The rocket did not lift off during our launch attempt. Comparing the recorded force with the vehicle weight explained the result, and we documented the difference between what we had verified on the bench and what remained untested in flight.',
    tools: 'Fusion 360, MATLAB, Simulink, 3D printing and instrumentation',
    images: [
      ['assets/work/fr1-workbench.webp', 'Our team’s FR-1 project on the workbench.'],
      ['assets/work/fr1-suspended.webp', 'The airframe suspended for a lab measurement.'],
      ['assets/work/fr1.jpg', 'The assembled model on its stand.'],
      ['images/image22.png', 'Exterior CAD model of FR-1.']
    ]
  },
  avionics: {
    question: 'For the FR-1 capstone, I wanted a compact way to record what the vehicle experienced throughout a test.',
    method: 'I designed a two-layer circuit board and wrote the embedded software to collect motion, pressure and temperature data. Keeping the measurements together on an SD card let me compare signals from the same moment after a test.',
    outcome: 'On the bench, I checked the sensor readings and confirmed that the board could save the data for review. The project produced ground-test records only. The launch attempt yielded no in-flight measurements.',
    tools: 'Autodesk Eagle, C++, Arduino, sensor fusion, data logging',
    images: [
      ['assets/work/instrumentation.jpg', 'The assembled flight computer with its sensor and logging modules.'],
      ['assets/work/board.jpg', 'The two-layer printed circuit board layout in Eagle.']
    ]
  },
  marine: {
    question: 'Could a group of surface robots surround a drifting piece of debris without exchanging messages?',
    method: 'I built OceanTrashEnv, a grid-world simulation with stationary and drifting targets. A centralized policy trained with proximal policy optimization (PPO) used a shared view of the scene to coordinate the robots. I scored each rollout on formation quality, time to converge and collisions.',
    outcome: 'In the stationary scenario, the simulated robots formed a ring with few collisions. They could follow drifting debris, but the ring became less reliable as the current changed. That difference was the most important limitation of the policy.',
    tools: 'Python, Gymnasium, Stable-Baselines3, multi-agent reinforcement learning',
    images: [
      ['images/image15.png', 'The simulated fleet at the start of a trial and after forming a ring around a stationary target.'],
      ['images/image14.png', 'Training performance on the stationary baseline.'],
      ['images/image16.png', 'Formation error and collision statistics across simulated trials.']
    ],
    resource: ['View on GitHub', 'https://github.com/Pr1neeth/Bio-Inspired-Multi-Robot-Aggregation-for-Marine-Waste-Encapsulation-in-Dynamic-Flows']
  },
  stand: {
    video: {
      src: 'assets/media/static-test.mp4', poster: 'assets/media/static-test.webp',
      duration: '0:11', caption: 'Outdoor ground test with the static stand and logging computer.'
    },
    question: 'A peak reading lasts only a moment. For our capstone, we needed to see how force changed over the whole test.',
    method: 'I designed the fixture in Fusion 360, machined the aluminum mounting parts and integrated an instrumented load cell. Recording the measurements to an SD card meant we could review a complete force trace afterward.',
    outcome: 'The trace let us distinguish a brief peak from the force sustained across the test. Comparing that record with the assembled vehicle’s weight helped our team explain the outcome of the FR-1 launch attempt.',
    tools: 'Fusion 360, machining, load cell instrumentation, Arduino',
    images: [
      ['assets/work/rig.jpg', 'The fixture in CAD, before machining and assembly.'],
      ['images/image11.png', 'The completed test stand with measurement hardware.'],
      ['images/image13.png', 'Force plotted against time from the ground test.']
    ]
  }
}

const labClips = [
  {
    title: 'Playing card pickup', duration: '0:18',
    src: 'assets/media/card-pickup.mp4', poster: 'assets/media/card-pickup.webp',
    caption: 'The gripper lifts a playing card from the mat by its edge.'
  },
  {
    title: 'Rings and a mystery disc', duration: '2:05',
    src: 'assets/media/rings.mp4', poster: 'assets/media/rings.webp',
    caption: 'The robot moves a blue disc and yellow rings across a black mat.'
  },
  {
    title: 'The dice trick', duration: '1:29',
    src: 'assets/media/dice.mp4', poster: 'assets/media/dice.webp',
    caption: 'A red die goes into a clear box. The robot moves a blue die and the cloth covering the box.'
  },
  {
    title: 'Silk from a bag', duration: '0:39',
    src: 'assets/media/silk.mp4', poster: 'assets/media/silk.webp',
    caption: 'The arm reaches into a velvet bag and pulls out a length of fabric.'
  },
  {
    title: 'Card prediction', duration: '2:40',
    src: 'assets/media/prediction.mp4', poster: 'assets/media/prediction.webp',
    caption: 'The arm moves over the cards before the prediction on the final card is revealed.'
  }
]

const root = document.documentElement
const header = document.querySelector('.top')
const navigation = document.querySelector('#navigation')
const links = [...navigation.querySelectorAll('a')]
const sections = links.map(link => document.querySelector(link.hash))
const menu = document.querySelector('.menu')
const theme = document.querySelector('.theme')

function updateTheme() {
  const dark = root.dataset.theme === 'dark'
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  theme.title = label
  theme.setAttribute('aria-label', label)
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0b0d0f' : '#ffffff'
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('portfolio-theme', root.dataset.theme) } catch {}
  updateTheme()
})
updateTheme()

function setMenu(open) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu')
}
menu.addEventListener('click', () => {
  const open = !header.classList.contains('open')
  setMenu(open)
  if (open) links[0].focus()
})
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false)
})
matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false))

function markSection() {
  const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 3
  const line = header.offsetHeight + window.innerHeight * .22
  const index = atBottom ? links.length - 1 : sections.findLastIndex(section => section.getBoundingClientRect().top <= line)
  links.forEach((link, i) => {
    if (i === Math.max(0, index)) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', markSection, { passive: true })
window.addEventListener('resize', markSection)
markSection()

const gallery = document.querySelector('#gallery')
const cards = [...gallery.querySelectorAll('.project')]
const all = document.querySelector('.all')
const status = document.querySelector('#project-status')
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)')

function moveGallery(delta) {
  const stride = cards[1].offsetLeft - cards[0].offsetLeft
  const end = gallery.scrollWidth - gallery.clientWidth
  let left = Math.round(gallery.scrollLeft / stride) * stride + delta * stride
  if (delta > 0 && gallery.scrollLeft >= end - 2) left = 0
  if (delta < 0 && gallery.scrollLeft < 2) left = end
  gallery.scrollTo({ left, behavior: prefersReduced.matches ? 'instant' : 'smooth' })
}
document.querySelector('.previous').addEventListener('click', () => moveGallery(-1))
document.querySelector('.next').addEventListener('click', () => moveGallery(1))
gallery.addEventListener('scrollend', () => {
  const bounds = gallery.getBoundingClientRect()
  const shown = cards.filter(card => {
    const {left, right} = card.getBoundingClientRect()
    return left >= bounds.left - 2 && right <= bounds.right + 2
  })
  status.textContent = shown.map(card => card.querySelector('h3').textContent).join(', ')
})
all.addEventListener('click', () => {
  const expanded = gallery.classList.toggle('expanded')
  all.setAttribute('aria-expanded', expanded)
  all.textContent = expanded ? 'Show less' : 'View all'
  gallery.scrollLeft = 0
  status.textContent = expanded ? 'All ' + cards.length + ' projects shown' : 'Showing featured projects'
})

const reader = document.querySelector('#study')
const content = reader.querySelector('.study-content')
const dismiss = reader.querySelector('.dismiss')
const next = reader.querySelector('.next-study')
const baseTitle = document.title
const labVideo = document.querySelector('#lab-video')
const playlist = document.querySelector('.playlist')
const labCaption = document.querySelector('#lab-caption')

function selectClip(index) {
  const clip = labClips[index]
  if (playlist.children[index].getAttribute('aria-current') !== 'true') {
    labVideo.pause()
    labVideo.poster = clip.poster
    labVideo.src = clip.src
    labVideo.querySelector('a').href = clip.src
    labVideo.querySelector('a').textContent = clip.title
    labCaption.textContent = clip.caption
    playlist.querySelector('[aria-current]').removeAttribute('aria-current')
    playlist.children[index].setAttribute('aria-current', 'true')
  }
  if (labVideo.paused) labVideo.play().catch(() => { /* Native controls remain available. */ })
  else labVideo.pause()
  const bounds = labVideo.getBoundingClientRect()
  if (bounds.top < header.offsetHeight || bounds.bottom > window.innerHeight) {
    labVideo.scrollIntoView({ block: 'center' })
  }
}

labClips.forEach((clip, index) => {
  const item = document.createElement('button')
  item.type = 'button'
  item.setAttribute('aria-controls', 'lab-video')
  if (index === 0) item.setAttribute('aria-current', 'true')
  const thumb = new Image()
  thumb.alt = ''
  thumb.loading = 'lazy'
  thumb.src = clip.poster
  const name = document.createElement('span')
  name.textContent = clip.title
  const time = document.createElement('span')
  time.textContent = clip.duration
  time.className = 'duration'
  item.append(thumb, name, time, document.querySelector('#player-icon').content.cloneNode(true))
  item.addEventListener('click', () => selectClip(index))
  playlist.append(item)
})

function updateClipControls() {
  for (const item of playlist.children) {
    const playing = item.hasAttribute('aria-current') && !labVideo.paused
    item.querySelector('use').setAttribute('href', playing ? '#pause' : '#play')
    item.setAttribute('aria-label', (playing ? 'Pause ' : 'Play ') + item.querySelector('span').textContent)
  }
}
labVideo.addEventListener('play', updateClipControls)
labVideo.addEventListener('pause', updateClipControls)
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && document.pictureInPictureElement !== labVideo) labVideo.pause()
  }).observe(labVideo)
}
updateClipControls()

// Preserve controls and full frames for both portrait phone footage and wide shots.
function projectFilm(clip) {
  const figure = document.createElement('figure')
  figure.className = clip.landscape ? 'film landscape' : 'film'
  const video = document.createElement('video')
  video.controls = video.playsInline = video.defaultMuted = video.muted = true
  video.preload = 'none'
  video.poster = clip.poster
  video.src = clip.src
  video.setAttribute('aria-labelledby', 'film-caption')
  const fallback = document.createElement('a')
  fallback.href = clip.src
  fallback.textContent = 'Open video'
  video.append(fallback)
  const caption = document.createElement('figcaption')
  caption.id = 'film-caption'
  caption.textContent = clip.caption
  figure.append(video, caption)
  return figure
}

function addText(tag, text, className) {
  const element = document.createElement(tag)
  element.textContent = text
  if (className) element.className = className
  content.append(element)
  return element
}

function addFigure([source, caption], parent = content) {
  const figure = document.createElement('figure')
  const image = document.createElement('img')
  image.src = source
  image.alt = caption
  const label = document.createElement('figcaption')
  label.textContent = caption
  const zoom = document.createElement('button')
  zoom.type = 'button'
  zoom.setAttribute('aria-label', 'Enlarge image. ' + caption)
  zoom.addEventListener('click', () => {
    const viewer = document.querySelector('#photo-viewer')
    content.querySelector('video')?.pause()
    viewer.querySelector('img').replaceWith(image.cloneNode())
    viewer.querySelector('figcaption').textContent = caption
    viewer.showModal()
  })
  zoom.append(image)
  figure.append(zoom, label)
  parent.append(figure)
}

const photoViewer = document.querySelector('#photo-viewer')
photoViewer.addEventListener('click', () => photoViewer.close())

function showProject() {
  if (location.hash === '#project-looplab') {
    history.replaceState(history.state, '', '#project-liquid-cooling-plate-design')
  }
  photoViewer.close()
  content.querySelector('video')?.pause()
  const index = cards.findIndex(card => card.hash === location.hash)
  if (index === -1) {
    reader.close()
    content.replaceChildren()
    document.title = baseTitle
    return
  }
  labVideo.pause()
  const card = cards[index]
  const study = studies[card.hash.slice('#project-'.length)]
  const title = card.querySelector('h3').textContent
  document.title = title + ' — ' + baseTitle
  reader.querySelector('.category').textContent = card.querySelector('.category').textContent
  next.href = cards[(index + 1) % cards.length].hash
  content.replaceChildren()
  addText('h2', title).id = 'study-title'
  if (study.video && !study.video.landscape) {
    const feature = document.createElement('div')
    feature.className = 'study-feature'
    const detail = document.createElement('div')
    detail.append(addText('p', study.question), addText('h3', 'My approach'), addText('p', study.method))
    feature.append(projectFilm(study.video), detail)
    content.append(feature)
  } else {
    addText('p', study.question)
    if (study.video) content.append(projectFilm(study.video))
    else addFigure(study.images[0])
    addText('h3', 'My approach')
    addText('p', study.method)
  }
  if (study.video) {
    const photos = document.createElement('div')
    photos.className = 'project-photos'
    study.images.slice(0, 2).forEach(image => addFigure(image, photos))
    content.append(photos)
  } else addFigure(study.images[1])
  addText('h3', 'What I found')
  addText('p', study.outcome)
  if (study.images.length > 3) {
    const photos = document.createElement('div')
    photos.className = 'project-photos'
    study.images.slice(2).forEach(image => addFigure(image, photos))
    content.append(photos)
  } else if (study.images[2]) addFigure(study.images[2])
  addText('p', study.tools, 'tools')
  if (study.resource) {
    const link = addText('a', study.resource[0], 'button')
    link.href = study.resource[1]
    link.target = '_blank'
    link.rel = 'noopener'
    link.append(document.querySelector('.resume svg').cloneNode(true))
  }
  if (!reader.open) reader.showModal()
  reader.scrollTop = 0
  dismiss.focus({ preventScroll: true })
}

// One history entry per visit to the reader, even when browsing several studies.
function visitProject(event) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (reader.open) history.replaceState(history.state, '', event.currentTarget.hash)
  else history.pushState({ fromPortfolio: true }, '', event.currentTarget.hash)
  showProject()
}
function closeProject() {
  if (history.state?.fromPortfolio) history.back()
  else {
    history.replaceState(null, '', '#projects')
    showProject()
    document.querySelector('#projects').scrollIntoView()
  }
}
cards.forEach(card => {
  const clip = studies[card.hash.slice('#project-'.length)].video
  if (clip) {
    const badge = document.createElement('span')
    badge.className = 'video-badge'
    badge.append(document.querySelector('#player-icon').content.cloneNode(true), clip.duration)
    card.querySelector('.cover').append(badge)
  }
  card.setAttribute('aria-haspopup', 'dialog')
  card.addEventListener('click', visitProject)
})
next.addEventListener('click', visitProject)
dismiss.addEventListener('click', closeProject)
reader.addEventListener('cancel', event => {
  event.preventDefault()
  closeProject()
})
reader.addEventListener('click', event => {
  if (event.target === reader) closeProject()
})
window.addEventListener('hashchange', showProject)
showProject()

const copy = document.querySelector('#copy-email')
const copyStatus = document.querySelector('#copy-status')
let clearStatus
copy.addEventListener('click', async () => {
  clearTimeout(clearStatus)
  const email = document.querySelector('.email a')
  try {
    await navigator.clipboard.writeText(email.textContent.trim())
    copyStatus.textContent = 'Email address copied'
    copy.querySelector('use').setAttribute('href', '#check')
  } catch {
    const range = document.createRange()
    range.selectNodeContents(email)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    copyStatus.textContent = 'Email selected. Use your device’s copy command.'
  }
  clearStatus = setTimeout(() => {
    copyStatus.textContent = ''
    copy.querySelector('use').setAttribute('href', '#copy')
  }, 2800)
})
