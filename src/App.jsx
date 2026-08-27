import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from 'framer-motion'
import { backgroundManifest, photoManifest } from './generated/photoManifest'
import { ArrowDown, ChevronLeft, ChevronRight, Heart, Mail, Music, Pause, Play, X } from 'lucide-react'
import './App.css'

const sisters = [
  { name: 'Avanti', nickname: 'Aaka', image: '/images/sister/IMG-20240603-WA0023.jpg', quote: 'Home feels warmer when you are around.', quoteMarathi: 'तू असलीस की घर अजून उबदार वाटतं.', message: 'Thank you for being my calm in all the chaos.', messageMarathi: 'माझ्या सगळ्या गोंधळात शांतता बनून राहिल्याबद्दल धन्यवाद.', memory: 'Our endless terrace conversations', memoryMarathi: 'आपल्या गच्चीवरच्या कधीही न संपणाऱ्या गप्पा', special: 'You notice the little things and make everyone feel seen.', specialMarathi: 'तू छोट्या छोट्या गोष्टी ओळखून प्रत्येकाला खास वाटू देतेस.' },
  { name: 'Swara', nickname: 'Pillay', image: '/images/sister2/IMG-20220627-WA0007.jpg', quote: 'Every little moment with you becomes a memory worth keeping.', quoteMarathi: 'तुझ्या प्रत्येक छोट्या क्षणात एक वेगळीच सुंदर आठवण दडलेली आहे...', message: 'You bring a bright kind of warmth to our family.', messageMarathi: 'तुझ्या सोबत घरात नेहमीच आनंदाची एक सुंदर झुळूक असते.', memory: 'The laughter we carry into every gathering', memoryMarathi: 'आपल्या प्रत्येक भेटीत सोबत येणारं ते मनमोकळं हसणं', special: 'You make ordinary family moments feel quietly special.', specialMarathi: 'साध्या कौटुंबिक क्षणांनाही तू खास बनवतेस.' },
]
const songs = [
  { title: 'A Little Celebration', artist: 'The soundtrack of us', description: 'For all the laughter in one room.', src: '/music/song1.mp3' },
  { title: 'Golden Hour', artist: 'A memory in warm light', description: 'For evenings that felt endless.', src: '/music/song2.mp3' },
  { title: 'Our Old House', artist: 'The places that raised us', description: 'For every corner that remembers.', src: '/music/song3.mp3' },
  { title: 'Rakhi Evening', artist: 'A festival memory', description: 'For the rituals we return to.', src: '/music/song4.mp3' },
  { title: 'Always Us', artist: 'For my sisters', description: 'For the bond that stays.', src: '/music/song5.mp3' },
]
const steps = ['Welcome', 'Rakhi', 'Memories', 'Letter', 'Sisters', 'Music', 'Celebration']
const fallbackPhotos = { sister: ['/images/sisters/sister-1.svg'], sister2: ['/images/sisters/sister-2.svg'], 'me-and-sister': ['/images/sisters/sister-1.svg'], siblings: ['/images/sisters/sister-1.svg'], family: ['/images/sisters/sister-1.svg'], memories: ['/images/sisters/sister-1.svg'], rakhi: ['/images/sisters/sister-1.svg'] }
const randomizedPhotos = Object.fromEntries(Object.entries(photoManifest).map(([key, photos]) => [key, [...photos].sort(() => Math.random() - 0.5)]))
const photoPool = (key) => randomizedPhotos[key]?.length ? randomizedPhotos[key] : fallbackPhotos[key].map((src) => ({ src, caption: 'Replace with your photograph' }))
const hasPhotos = (key) => Boolean(randomizedPhotos[key]?.length)
const backgroundStyle = (key) => hasPhotos(key) ? { backgroundImage: `url(${photoPool(key)[0].src})` } : undefined

const journeyQuotes = {
  sister: 'तुझं हसणं हीच काही आठवणींची सुरुवात असते.',
  sister2: 'काही माणसं आपल्या आयुष्यात आठवणी निर्माण करण्यासाठीच येतात. ❤️',
  'me-and-sister': 'काही नाती शब्दांपेक्षा आठवणींनी जास्त बोलतात.',
  siblings: 'भावंडांसोबत घालवलेले क्षणच मोठे झाल्यावर सर्वात जास्त आठवतात.',
  family: 'घर म्हणजे फक्त एक जागा नाही, तर जिथे आपल्या आठवणी जिवंत राहतात ते ठिकाण.',
}
const letterRecipient = 'Dear Aaka & Pillay,'

function JourneyPhoto({ photo, index, items, onOpen, className = '' }) {
  return <motion.figure className={`journey-photo ${className}`} onClick={() => onOpen(items, index)} whileHover={{ y: -6, scale: 1.025 }}><img src={photo.src} alt="Personal memory" loading={index > 1 ? 'lazy' : 'eager'} />{photo.categoryCaption && <figcaption>{photo.categoryCaption}</figcaption>}</motion.figure>
}

function Page3Journey({ reducedMotion, onOpen }) {
  const sections = [
    { key: 'sister', label: '01 / Just Avanti', title: 'JUST AVANTI', marathi: 'तुझ्या छोट्या छोट्या क्षणांमध्ये किती सुंदर आठवणी दडलेल्या आहेत...', className: 'journey-just-you' },
    { key: 'sister2', label: '02 / Just Swara', title: 'JUST SWARA', marathi: 'तुझ्या प्रत्येक छोट्या क्षणात एक वेगळीच सुंदर आठवण दडलेली आहे...', className: 'journey-just-swara' },
    { key: 'me-and-sister', label: '03 / Just us', title: 'JUST US', marathi: 'फक्त आपण दोघं... आठवणींच्या या सुंदर प्रवासात.', className: 'journey-just-us' },
    { key: 'siblings', label: '04 / Together as siblings', title: 'TOGETHER AS SIBLINGS', marathi: 'फक्त भावंडं नाही... एकमेकांच्या आयुष्याचा एक सुंदर भाग.', className: 'journey-siblings' },
    { key: 'family', label: '05 / Family', title: 'OUR FAMILY', marathi: 'आपलं कुटुंब... जिथे आठवणींची सुरुवात होते.', className: 'journey-family' },
  ]
    return <div className="page3-journey"><div className="journey-scroll-cue">SCROLL TO DISCOVER<span>आठवणींच्या प्रवासात चला...</span><ChevronRight size={15} /></div>{sections.map((section) => { const names = ['Avanti — Aaka', 'Swara — Pille', 'Viraj — Shambhu']; const items = photoPool(section.key).map((photo, index) => ({ ...photo, categoryCaption: section.key === 'siblings' && index < names.length ? names[index] : '' })); return <motion.article key={section.key} className={`journey-scene ${section.className}`} initial={false} whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .22 }} transition={{ duration: .8 }}><div className="journey-copy"><span className="section-kicker">{section.label}</span><h3>{section.title}</h3><p className="journey-marathi">{section.marathi}</p><p className="journey-quote">{journeyQuotes[section.key]}</p>{section.key === 'siblings' && <p className="journey-names">Avanti — Aaka · Swara — Pille · Viraj — Shambhu</p>}</div><div className="journey-photos">{items.map((photo, index) => <JourneyPhoto key={`${photo.src}-${index}`} photo={photo} index={index} items={items} onOpen={onOpen} className={`journey-photo-${index % 5}`} />)}</div></motion.article> })}</div>
}
function CinematicBackground({ page, className = '' }) {
  const source = backgroundManifest[String(page)]
  const positions = { 1: 'center center', 2: 'center center', 3: 'center center', 4: 'center center', 5: 'center center', 6: 'center center', 7: 'center center' }
  return source ? <AnimatePresence mode="wait"><motion.div key={source} className={`cinematic-background ${className}`} style={{ '--page-background': `url("${source}")`, '--background-position': positions[page] }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .8 }} aria-hidden="true" /></AnimatePresence> : null
}

function WelcomePoem({ visible, reducedMotion }) {
  const lines = ['नातं आपल्या दोघांचं खास आहे,', 'हसण्यात, भांडण्यातही एक गोडवा आहे.', 'तू अशीच हसत राहावी,', 'हीच माझी मनापासून इच्छा आहे. ❤️']
  return <AnimatePresence>{visible && <motion.div className="welcome-poem" initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><h3>माझ्या बहिणीसाठी...</h3>{lines.map((line, index) => <motion.span key={line} initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : index * .12 }}>{line}</motion.span>)}<strong>Happy Raksha Bandhan, Aaka ❤️</strong></motion.div>}</AnimatePresence>
}

function App() {
  const [active, setActive] = useState(0)
  const [rakhiOpened, setRakhiOpened] = useState(false)
  const [letterOpened, setLetterOpened] = useState(false)
  const [selectedSister, setSelectedSister] = useState(null)
  const [cursorParticles, setCursorParticles] = useState([])
  const [lightboxItems, setLightboxItems] = useState([])
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [songIndex, setSongIndex] = useState(0)
  const audioRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const ended = () => { setSongIndex((index) => (index + 1) % songs.length); setPlaying(true) }
    audio.addEventListener('ended', ended)
    return () => audio.removeEventListener('ended', ended)
  }, [])
  useEffect(() => {
    const sections = steps.map((_, index) => document.getElementById(`section-${index}`)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(Number(entry.target.id.replace('section-', ''))) }), { threshold: 0.45 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return undefined
    let particleId = 0
    let lastMove = 0
    const move = (event) => {
      if (event.timeStamp - lastMove < 45) return
      lastMove = event.timeStamp
      const id = particleId++
      setCursorParticles((particles) => [...particles.slice(-8), { id, x: event.clientX, y: event.clientY }])
      window.setTimeout(() => setCursorParticles((particles) => particles.filter((particle) => particle.id !== id)), 500)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reducedMotion])
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const tryStart = () => audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    const timer = window.setTimeout(tryStart, 100)
    window.addEventListener('pointerdown', tryStart, { once: true })
    window.addEventListener('keydown', tryStart, { once: true })
    return () => { window.clearTimeout(timer); window.removeEventListener('pointerdown', tryStart); window.removeEventListener('keydown', tryStart) }
  }, [])
  useEffect(() => { if (audioRef.current) { audioRef.current.src = songs[songIndex].src; audioRef.current.currentTime = 0; audioRef.current.load() } }, [songIndex])
  useEffect(() => { if (audioRef.current) audioRef.current.volume = 0.7 }, [])
  useEffect(() => { if (audioRef.current) { if (playing) audioRef.current.play().catch(() => setPlaying(false)); else audioRef.current.pause() } }, [playing, songIndex])
  const goTo = (index) => { setActive(index); document.getElementById(`section-${index}`)?.scrollIntoView({ behavior: 'smooth' }) }
  const begin = () => { setPlaying(true); audioRef.current?.play().catch(() => setPlaying(false)); goTo(1) }
  const toggleMusic = () => { if (!audioRef.current) return; if (playing) audioRef.current.pause(); else audioRef.current.play().catch(() => setPlaying(false)) }
  const selectSong = (index) => { setSongIndex(index); setPlaying(true) }
  const tiltElement = (event) => { const rect = event.currentTarget.getBoundingClientRect(); const x = ((event.clientX - rect.left) / rect.width - .5) * 8; const y = ((event.clientY - rect.top) / rect.height - .5) * -8; event.currentTarget.style.setProperty('--tilt-x', `${x}deg`); event.currentTarget.style.setProperty('--tilt-y', `${y}deg`) }
  const resetTilt = (event) => { event.currentTarget.style.setProperty('--tilt-x', '0deg'); event.currentTarget.style.setProperty('--tilt-y', '0deg') }
  const openPhoto = (items, index) => { setLightboxItems(items); setLightboxIndex(index) }

  return (
    <main>
      <CinematicBackground page={active + 1} />
      <nav className="progress-nav" aria-label="Story progress">{steps.map((step, index) => <button key={step} className={active === index ? 'active' : ''} onClick={() => goTo(index)}><span>0{index + 1}</span>{step}</button>)}</nav>
      <motion.section id="section-0" className="hero section-shell" initial={reducedMotion ? false : { opacity: 0 }} animate={reducedMotion ? {} : { opacity: 1 }} transition={{ duration: 1.2 }}><div className="personal-background" style={backgroundStyle('sister')} /><div className="grain" /><div className="mandala mandala-one" /><div className="mandala mandala-two" /><div className="petals">✦　❋　✦</div><div className="hero-copy"><p className="eyebrow">For my sister / माझ्या बहिणीसाठी...</p><motion.p className="hero-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>For the most special sister in my world...</motion.p><motion.h1 initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: .65, duration: .9 }}>Happy Raksha<br /><em>Bandhan</em> <Heart fill="currentColor" /></motion.h1><p className="bilingual-hero">माझ्या खास बहिणीसाठी</p><WelcomePoem visible={active === 0} reducedMotion={reducedMotion} /><button className="begin-button" onClick={begin}>Tap to begin <ArrowDown size={16} /></button></div><div className="diya diya-left">◒</div><div className="diya diya-right">◒</div></motion.section>
      <motion.section id="section-1" className="story-section rakhi-section" initial={reducedMotion ? false : { opacity: 0, y: 30 }} whileInView={reducedMotion ? {} : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }}><div className="personal-background" style={backgroundStyle('rakhi')} /><div className="section-kicker">02 / The rakhi</div><div className="rakhi-meaning"><div className="rakhi-meaning-copy"><h2>राखीचा धागा छोटासा...<br /><em>पण त्यातलं नातं आयुष्यभराचं.</em></h2><p>रक्षाबंधन म्हणजे फक्त मनगटावर राखी बांधण्याचा दिवस नाही. हा दिवस आहे त्या नात्याची आठवण करून देणारा, ज्यात प्रेम आहे, काळजी आहे, भांडणं आहेत, हसणं आहे आणि एकमेकांसाठी कायम उभं राहण्याचं वचन आहे.</p><p>राखीचा हा छोटासा धागा भाऊ-बहिणीच्या नात्याला एका सुंदर भावनेने जोडतो — <strong>कितीही अंतर असलं, कितीही वर्षं गेली, तरी आपलं नातं तसंच राहणार. ❤️</strong></p></div><motion.button className={`rakhi-photo ${rakhiOpened ? 'revealed' : ''}`} onClick={() => setRakhiOpened(true)} aria-label="View Rakhi image 3" whileHover={{ scale: 1.02, rotate: 2 }}><img src="/images/rakhi/3.avif" alt="Rakhi celebration" /></motion.button></div><AnimatePresence>{rakhiOpened && <motion.p className="reveal-message" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>कधी धागा हातात बांधला जातो,<br />आणि कधी तोच धागा आयुष्यभर मनात राहतो.</motion.p>}</AnimatePresence><button className="text-button" onClick={() => goTo(2)}>Continue our story <ChevronRight size={18} /></button></motion.section>
      <section id="section-2" className="story-section memories-section"><Page3Journey reducedMotion={reducedMotion} onOpen={openPhoto} /><button className="text-button" onClick={() => goTo(3)}>There is more to say <ChevronRight size={18} /></button></section>
      <section id="section-3" className="story-section letter-section"><div className="section-kicker">04 / A letter</div><div className="letter-layout"><div><h2>I have something<br /><em>to tell you...</em></h2><p className="muted">A few words I should say more often.</p><button className="letter-trigger" onClick={() => setLetterOpened(true)}><Mail size={18} /> Open the letter</button></div><motion.div className={`envelope ${letterOpened ? 'opened' : ''}`} onClick={() => setLetterOpened(true)}><div className="envelope-flap" /><div className="letter-paper"><p>Dear Sister,</p><p>We may fight over the smallest things, annoy each other endlessly, and sometimes pretend we don't care...</p><p>But no matter where life takes us, you will always have a special place in my heart.</p><p>Thank you for the laughter, the memories, the fights, the craziness, and all the little moments that made growing up so special.</p><p>Some bonds are chosen. Some bonds are inherited. But a sibling bond becomes a part of who we are.</p><p>No matter how old we become, you will always be my sister first.</p><p className="marathi-note">तू माझी बहिण आहेस, हीच माझ्या आयुष्यातली सगळ्यात सुंदर गोष्ट आहे.</p><p className="signoff">Happy Raksha Bandhan ❤️<br />Your brother</p></div><span className="envelope-label">For my sister, with love</span></motion.div></div><button className="text-button" onClick={() => goTo(4)}>Meet the star of this story <ChevronRight size={18} /></button></section>
      <section id="section-4" className="story-section sisters-section"><div className="personal-background" style={backgroundStyle('sister')} /><div className="section-kicker">05 / For my sisters ❤️</div><h2>The people who make<br /><em>home feel like home.</em></h2><p className="marathi-note section-marathi-title">माझ्या दोन्ही बहिणींसाठी...</p><div className="sister-grid">{sisters.map((sister, index) => <motion.button className={`sister-card sister-card-${index}`} key={sister.name} onClick={() => setSelectedSister({ ...sister, image: photoPool(sister.name === 'Swara' ? 'sister2' : 'sister')[0]?.src || sister.image })} onMouseMove={tiltElement} onMouseLeave={resetTilt} whileHover={{ y: -8 }}><div className="sister-number">0{index + 1}</div><img src={photoPool(sister.name === 'Swara' ? 'sister2' : 'sister')[0]?.src || sister.image} alt={sister.name} /><div className="sister-info"><h3>{sister.name}</h3><p>{sister.nickname}</p><q>{sister.quote}</q><span className="marathi-note">{sister.quoteMarathi}</span><p className="card-message">You are not just my sister. You are one of the most important chapters of my life.</p></div></motion.button>)}</div><button className="text-button" onClick={() => goTo(5)}>Choose a song <ChevronRight size={18} /></button></section>
      <section id="section-5" className="story-section music-section"><div className="section-kicker">06 / The soundtrack</div><div className="music-copy"><Music size={28} /><h2>Every family has<br /><em>a soundtrack.</em></h2><p>Put on a song. Stay for a memory.</p></div><div className="playlist">{songs.map((song, index) => <button className={index === songIndex ? 'song active' : 'song'} key={song.title} onClick={() => selectSong(index)}><span>0{index + 1}</span><div><b>{song.title}</b><small>{song.artist}</small></div>{index === songIndex && <span className="equalizer">▂▅▃▇</span>}</button>)}</div><button className="text-button" onClick={() => goTo(6)}>The grand finale <ChevronRight size={18} /></button></section>
      <motion.section id="section-6" className="final-section section-shell" initial={reducedMotion ? false : { opacity: 0, scale: .97 }} whileInView={reducedMotion ? {} : { opacity: 1, scale: 1 }} viewport={{ once: true, amount: .35 }}><div className="confetti-field">✦　•　✧　•　✦　•　✧</div><div className="fireworks">✦　✧　✦</div><div className="final-rakhi">✦</div><div className="blessing-journey"><p className="eyebrow">A blessing from your brother</p><h2>तुमच्या उद्याच्या प्रत्येक दिवसासाठी...</h2><p className="final-subtitle">मनापासून काही शुभेच्छा ❤️</p><motion.article className="blessing-block" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><h3>Avanti <span>/ Aaka</span></h3><p>आका, तुझ्या आयुष्यात येणारा प्रत्येक दिवस नवीन आनंद, नवीन स्वप्नं आणि नवीन संधी घेऊन येवो.<br /><br />तुझ्या प्रत्येक स्वप्नाला उंच भरारी मिळो, तुझ्या मेहनतीला यश मिळो, आणि तुझ्या चेहऱ्यावरचं हसू कधीच कमी होऊ नये.<br /><br />आयुष्य तुला कितीही वेगवेगळ्या वाटांवर घेऊन जाऊ दे, पण तुझा आत्मविश्वास नेहमी तुझ्यासोबत राहो.<br /><br />तुला जे हवं आहे ते मिळावं, जिथे जायचं आहे तिथे पोहोचावंस आणि प्रत्येक छोट्या-मोठ्या यशाचा मनापासून आनंद घ्यावास.<br /><br />तुझा भाऊ म्हणून तुझ्या प्रत्येक चांगल्या उद्यासाठी माझ्या मनापासून शुभेच्छा.</p><q>तुझी स्वप्नं मोठी असू देत, तुझी पावलं त्याहून मोठी असू देत, आणि तुझं हसू नेहमी तसंच सुंदर राहू दे. ❤️</q></motion.article><motion.article className="blessing-block" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .15 }}><h3>Swara <span>/ Pillay</span></h3><p>पिल्ले, तुझ्या आयुष्याचा प्रत्येक नवीन टप्पा आनंद आणि यशाने भरलेला असो.<br /><br />तुझ्या मनातली प्रत्येक सुंदर इच्छा हळूहळू सत्यात उतरावी, तुझ्या मेहनतीला योग्य फळ मिळावं, आणि आयुष्यात तुला नेहमी चांगली माणसं आणि सुंदर क्षण मिळावेत.<br /><br />कधीही स्वतःवरचा विश्वास कमी होऊ देऊ नकोस. तू ज्या गोष्टीसाठी प्रयत्न करशील, त्यात मनापासून यश मिळो.<br /><br />तुझ्या पुढच्या प्रवासासाठी खूप साऱ्या शुभेच्छा, खूप सारा आनंद आणि भरपूर सुंदर आठवणी.</p><q>आयुष्याच्या प्रत्येक वळणावर तुला आनंदाची नवी कारणं मिळत राहोत, आणि तुझ्या प्रत्येक पावलाला यशाची साथ मिळत राहो. ❤️</q></motion.article><motion.div className="brother-blessing" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: .25 }}><p>आयुष्य पुढे जात राहील, आपण मोठे होत राहू, नवीन जबाबदाऱ्या येतील, नवीन वाटा सापडतील...<br /><br />पण काही नाती काळाबरोबर बदलत नाहीत. आपलं नातंही असंच कायम राहो.<br /><br />तुम्ही दोघीही नेहमी आनंदी राहा, स्वतःची स्वप्नं पूर्ण करा आणि आयुष्य मनापासून जगा. कुठेही असलात, कितीही दूर असलात, तुमच्यासाठी तुमचा भाऊ नेहमीच इथे असेल. ❤️</p><h4>रक्षाबंधनाच्या मनःपूर्वक शुभेच्छा!</h4><p>आका आणि पिल्ले, तुमच्या आयुष्यात सुख, समाधान, यश आणि आनंद सदैव नांदो. ❤️</p><strong>तुमचा भाऊ ❤️</strong></motion.div></div><div className="made-with">Made with love <Heart size={13} fill="currentColor" /></div></motion.section>
      <AnimatePresence>{letterOpened && <motion.div className="letter-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.article className="letter-reading-view" initial={{ opacity: 0, scale: .86, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .86, y: 30 }} transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }}><button className="letter-close" onClick={() => setLetterOpened(false)}>CLOSE <X size={16} /></button><p className="eyebrow">A letter for Avanti & Swara</p><h2>{letterRecipient}</h2><div className="letter-reading-copy"><p>लहानपणापासून आपण सोबत वाढलो. कधी छोट्या छोट्या गोष्टींवर भांडलो, एकमेकांना चिडवलं, आणि तरीही शब्द न बोलता एकमेकांची काळजी घेत राहिलो.</p><p>तुझ्यासोबतच्या त्या साध्या आठवणी आजही माझ्या मनात तितक्याच जिवंत आहेत. तुझं हसणं, तुझा हट्ट, आणि घरात तुझी असणारी ऊब, हे सगळं माझ्यासाठी खूप खास आहे.</p><p>Some relationships don't need constant words. आपल्यातलं नातंही तसंच आहे.</p><p>तू मोठी होताना पाहताना मला तुझा नेहमीच अभिमान वाटतो. तुझ्या प्रत्येक स्वप्नाला, प्रत्येक यशाला आणि प्रत्येक नव्या सुरुवातीला माझ्या मनापासून शुभेच्छा.</p><p>No matter how much life changes, you will always be my little sister. आयुष्य कुठेही घेऊन जाऊ दे, तुझा भाऊ नेहमी तुझ्या सोबत असेल.</p><p>राखीचा हा धागा फक्त मनगटावर बांधलेला नसतो. तो आपल्या आठवणींचा, विश्वासाचा आणि आयुष्यभर टिकणाऱ्या प्रेमाचा धागा असतो.</p><p>तू नेहमी आनंदी राहावी, धैर्याने पुढे जावीस आणि तुला हवं ते सगळं मिळावं, हीच माझी मनापासून इच्छा.</p><p>I may not say it often, but I am always proud of you.</p><p className="signoff">Happy Raksha Bandhan, Aaka ❤️<br />तुझा भाऊ ❤️</p></div></motion.article></motion.div>}</AnimatePresence>
      <audio ref={audioRef} src={songs[0].src} preload="auto" autoPlay onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className={`music-toggle ${playing ? 'is-playing' : ''}`} aria-label={playing ? 'Pause music' : 'Resume music'} onClick={toggleMusic}>{playing ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}</button>
      <AnimatePresence>{selectedSister && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedSister(null)}><motion.div className="sister-modal" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={(event) => event.stopPropagation()}><button className="close-button" onClick={() => setSelectedSister(null)}><X size={19} /></button><img src={selectedSister.image} alt={selectedSister.name} /><div><p className="eyebrow">For {selectedSister.name}</p><h2>{selectedSister.nickname}</h2><q>{selectedSister.quote}</q><p className="marathi-note">{selectedSister.quoteMarathi}</p><p>{selectedSister.message}</p><p className="marathi-note">{selectedSister.messageMarathi}</p><p><strong>Our favorite memory</strong><br />{selectedSister.memory}</p><p className="marathi-note">{selectedSister.memoryMarathi}</p><p><strong>Why you are special</strong><br />{selectedSister.special}</p><p className="marathi-note">{selectedSister.specialMarathi}</p></div></motion.div></motion.div>}</AnimatePresence>
      <AnimatePresence>{lightboxItems.length > 0 && <motion.div className="lightbox-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightboxItems([])}><motion.div className="lightbox" initial={{ scale: .9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(event) => event.stopPropagation()}><button className="close-button" onClick={() => setLightboxItems([])}><X size={19} /></button><button className="lightbox-arrow previous" aria-label="Previous photo" onClick={() => setLightboxIndex((lightboxIndex + lightboxItems.length - 1) % lightboxItems.length)}><ChevronLeft /></button><img src={lightboxItems[lightboxIndex].src} alt={lightboxItems[lightboxIndex].caption} /><button className="lightbox-arrow next" aria-label="Next photo" onClick={() => setLightboxIndex((lightboxIndex + 1) % lightboxItems.length)}><ChevronRight /></button><p className="eyebrow">Our memory / {lightboxItems[lightboxIndex].caption}</p></motion.div></motion.div>}</AnimatePresence>
      {cursorParticles.map((particle) => <span className="cursor-particle" key={particle.id} style={{ left: particle.x, top: particle.y }} />)}
    </main>
  )
}

export default App
