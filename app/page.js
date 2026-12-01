'use client'

import { useEffect, useState } from 'react'

const photos = Array.from({ length: 30 }, (_, i) => '/images/wedding_' + String(i + 1).padStart(2, '0') + '.webp')
const galleryPhotos = [14,1,15,3,16,5,6,7,8,17,18,19,20,21,22]
const films = [
  { title: 'A DAY IN MOTION', meta: 'Wedding film / 01', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4', poster: '/images/day-in-motion.webp' },
  { title: 'THE QUIET BEFORE', meta: 'Wedding film / 02', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4', poster: photos[5] },
  { title: 'AFTER THE VOWS', meta: 'Wedding film / 03', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4', poster: photos[6] },
]

export default function Home() {
  const [menu, setMenu] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [heroSlide, setHeroSlide] = useState(0)
  const [formState, setFormState] = useState('idle')

  useEffect(() => {
    const timer = setInterval(() => setHeroSlide(v => (v + 1) % 3), 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  return (
    <main className="ukp-new">
      <header className="site-header">
        <nav className="header-side header-left"><a href="#gallery">WORK</a><a href="#films">FILMS</a></nav>
        <a className="ukp-logo" href="#top"><span>UKP</span><small>UTTARA KARNATAKA</small></a>
        <nav className="header-side header-right"><a href="#about">ABOUT</a><a href="#contact-form">CONTACT</a><a className="accent-button" href="#availability">CHECK AVAILABILITY</a></nav>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><span/><span/></button>
      </header>
      {menu && <div className="mobile-nav"><a href="#gallery" onClick={() => setMenu(false)}>WORK</a><a href="#about" onClick={() => setMenu(false)}>ABOUT</a><a href="#films" onClick={() => setMenu(false)}>FILMS</a><a href="#contact-form" onClick={() => setMenu(false)}>CONTACT</a><a className="accent-button" href="#availability" onClick={() => setMenu(false)}>CHECK AVAILABILITY</a></div>}

      <section className="ukp-hero" id="top">
        <div className="hero-slides">
          {[26,14,5].map((photoIndex, index) => <div className={'hero-slide ' + (heroSlide === index ? 'is-active' : '')} key={photoIndex}><img src={photos[photoIndex]} alt="Wedding photography" /></div>)}
        </div>
        <div className="hero-overlay"/>
        <div className="hero-content">
          <p className="hero-kicker">WEDDING PHOTOGRAPHY / UTTARA KARNATAKA</p>
          <h1><span>WEDDING PHOTOGRAPHER</span><em>in Uttara Karnataka</em></h1>
          <p className="hero-sub">Honest photographs, cinematic films and the people you never want to forget.</p>
          <div className="hero-actions"><a className="accent-button" href="#availability">CHECK AVAILABILITY</a><a className="ghost-button" href="#gallery">VIEW STORIES</a></div>
        </div>
        <div className="hero-indicators">{[0,1,2].map(i => <button key={i} className={heroSlide === i ? 'active' : ''} onClick={() => setHeroSlide(i)}><span/></button>)}</div>
        <div className="hero-meta"><span>WEDDINGS / PORTRAITS / FILMS</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="ukp-intro" id="about">
        <div className="intro-collage"><figure className="intro-photo intro-photo-a"><img src={photos[0]} alt="Wedding portrait"/></figure><figure className="intro-photo intro-photo-b"><img src={photos[7]} alt="Wedding couple"/></figure></div>
        <div className="intro-copy"><p className="eyebrow">01 / THE APPROACH</p><h2>Every wedding is a story.<br/><em>We photograph yours.</em></h2><p className="intro-body">We work quietly, observe closely and make photographs that feel like you — the grand gestures, the small glances and everything in between.</p></div>
      </section>

      <section className="ukp-gallery" id="gallery">
        <div className="gallery-title"><div><p className="eyebrow">02 / THE ARCHIVE</p><h2>Moments we've <em>captured.</em></h2></div><p className="gallery-description">A selection of real celebrations, portraits and quiet in-between moments from the UKP archive.</p></div>
        <div className="gallery-wrap"><div className="gallery-rule"/><div className="masonry-grid">
          {galleryPhotos.map((photoIndex, index) => <button className={'masonry-item masonry-' + (index % 3)} key={photoIndex} onClick={() => setLightbox(photoIndex)}><img src={photos[photoIndex]} alt={'Wedding photograph ' + (index + 1)} /><span>{String(index + 1).padStart(2,'0')} — {index % 3 === 0 ? 'Wedding' : index % 3 === 1 ? 'Portrait' : 'The in-between'}</span></button>)}
        </div></div>
        <div className="portfolio-links"><a href="#gallery">Wedding portfolio <span>→</span></a><a href="#contact-form">Pre-wedding portfolio <span>→</span></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">More on Instagram <span>↗</span></a></div>
      </section>

      <a className="whatsapp-float" href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 32 32"><path d="M27.5 4.6A14.4 14.4 0 0 0 4.8 21.9L3 28.7l7-1.8a14.4 14.4 0 0 0 17.5-22.3ZM16 27a11.9 11.9 0 0 1-6.1-1.7l-.4-.2-4.1 1.1 1.1-4-.3-.4A11.9 11.9 0 1 1 16 27Zm6.5-8.9c-.4-.2-2.4-1.2-2.8-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.3-.5.3-.9.1-2.4-1.2-4-2.2-5.6-5-.4-.7.4-.7 1.1-2.3.1-.3 0-.6-.1-.8-.1-.2-.9-2.1-1.2-2.9-.3-.8-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.3.4-1.3 1.3-1.3 3.2s1.3 3.7 1.5 4c.2.3 2.5 3.9 6 5.4 2.2 1 3 1.1 4.1.9.7-.1 2.4-1 2.8-1.9.4-.9.4-1.7.3-1.9-.1-.2-.3-.3-.7-.5Z"/></svg></a>

      <section className="interlude"><div className="interlude-image"><img src={photos[20]} alt="Wedding detail"/></div><div className="interlude-copy"><span>03 / THE IN-BETWEEN</span><h2>The photographs<br/>you didn't know<br/><i>you needed.</i></h2><p>Between the rituals and portraits are hundreds of tiny stories. That's where we like to be.</p></div></section>

      <section className="films" id="films"><div className="films-head"><span className="section-index">04 / MOVING STORIES</span><h2>Keep it<br/><i>moving.</i></h2><p>Because some memories sound like laughter<br/>and move exactly like this.</p></div><div className="film-stack">
        {films.map((film, i) => <button className="film-card" key={film.src} onClick={() => setLightbox({film})}><div className="film-media"><img src={film.poster} alt=""/><div className="film-fallback">PHOTOGRAPH UNAVAILABLE</div></div><div className="film-info"><span>0{i+1}</span><div><h3>{film.title}</h3><p>{film.meta}</p></div><b>PLAY ↗</b></div></button>)}
      </div></section>

      <section className="process" id="process"><div className="section-index">05 / THE PROCESS</div><div className="process-body"><div className="process-intro"><span>NO FORMULAS. JUST A GOOD WAY OF WORKING.</span><h2>From the first<br/><i>hello</i> to the<br/>final frame.</h2></div><div className="process-list"><div><span>01</span><h3>GET IN TOUCH</h3><p>Tell us your date, place and what matters to you. We’ll take it from there.</p></div><div><span>02</span><h3>MAKE A PLAN</h3><p>We talk through the day, the people and the moments you never want to miss.</p></div><div><span>03</span><h3>LIVE THE DAY</h3><p>You enjoy it. We stay close enough to notice everything worth keeping.</p></div></div></div></section>

      <section className="services"><div className="section-index">06 / WHAT WE DO</div><div className="service-list-group"><div><span>01</span><h3>WEDDINGS</h3><p>Full-day coverage built around the rhythm of your celebration.</p><a href="#contact-form">VIEW EXPERIENCE →</a></div><div><span>02</span><h3>PRE-WEDDINGS</h3><p>Unhurried photographs somewhere that feels like the two of you.</p><a href="#contact-form">START A CONVERSATION →</a></div><div><span>03</span><h3>FILMS</h3><p>Cinematic moving images that bring voices, music and atmosphere back.</p><a href="#films">WATCH FILMS →</a></div></div></section>

      <section className="availability" id="availability"><div className="availability-heading"><span>07 / AVAILABILITY</span><h2>Your date<br/><i>matters.</i></h2><div className="availability-photo"><img src={photos[26]} alt="Wedding moment"/></div></div><div className="availability-copy"><p>Dates are limited so every story gets the attention it deserves.</p><a href="#contact-form">CHECK YOUR DATE →</a></div></section>

      <section className="packages remember-section"><div className="section-index">08 / COVERAGE</div><div className="remember-layout"><div className="remember-sticky"><p className="eyebrow">COVERAGE, YOUR WAY</p><h2>Choose the way<br/><i>you want to remember.</i></h2><p>Every celebration is different. We build coverage around your day, your people and the moments that matter.</p></div><div className="remember-cards">
        {[['01 / ESSENTIAL','Wedding coverage',14,'Thoughtful photography for the parts of the day you want held onto.'],['02 / FULL STORY','Wedding + film',15,'Still photographs paired with a cinematic record of voices, movement and atmosphere.'],['03 / DESTINATION','Made for the journey',16,'Coverage for celebrations across Karnataka and destination locations.']].map(item => <article className="remember-card" key={item[0]}><div className="remember-image"><img src={photos[item[2]]} alt="Wedding"/></div><div className="remember-card-copy"><span>{item[0]}</span><h3>{item[1]}</h3><p>{item[3]}</p><a href="#availability">CHECK AVAILABILITY →</a></div></article>)}
      </div></div></section>

      <section className="faq"><div className="section-index">09 / FAQ</div><div className="faq-grid"><div><p className="eyebrow">GOOD TO KNOW</p><h2>Before we<br/><i>get started.</i></h2></div><div className="faq-list">{['Where do you cover?','How far in advance should we book?','What’s included?','Do you shoot candid or traditional?','When will we receive our photographs?','Do you travel?'].map((q,i) => <details key={q}><summary>{q}</summary><p>{['We photograph weddings across Karnataka and can travel for destination celebrations.','Popular dates can fill early, so reaching out as soon as you have your date is the safest move.','Your final collection is shaped around the coverage you choose. We’ll walk you through the options before you book.','Both. We stay observant and unobtrusive while making sure the important rituals and family photographs are covered.','Delivery timing depends on the collection and season. We’ll confirm the expected timeline when you book.','Yes. Tell us where you’re getting married and we’ll work out the travel details with you.'][i]}</p></details>)}</div></div></section>

      <section className="closing"><div className="closing-image"><img src={photos[26]} alt="Couple portrait"/></div><div className="closing-copy"><span>10 / YOUR STORY</span><h2>Let's tell<br/><i>your story.</i></h2><p>Available for weddings and intimate celebrations across Karnataka and destination locations.</p><a className="accent-button" href="#contact-form">CHECK YOUR DATE ↗</a></div></section>

      <section className="contact-section" id="contact-form"><div className="section-index">11 / ENQUIRE</div><div className="contact-grid"><div className="contact-copy"><p className="eyebrow">LET'S TALK ABOUT YOUR DAY</p><h2>Tell us<br/><i>everything.</i></h2><p>Share your date, location and a little about what you’re planning. We’ll get back to you with availability and the next steps.</p></div><form className="enquiry-form" onSubmit={async e => {e.preventDefault();setFormState('sending');try{const payload=Object.fromEntries(new FormData(e.currentTarget).entries());const res=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});if(!res.ok)throw new Error();e.currentTarget.reset();setFormState('sent')}catch{setFormState('error')}}}><label>YOUR NAME<input name="name" required/></label><label>EMAIL<input name="email" type="email" required/></label><label>WEDDING DATE<input name="date" placeholder="dd/mm/yyyy"/></label><label>LOCATION<input name="location"/></label><label className="full">MESSAGE<textarea name="message" rows="5"/></label><button className="accent-button" disabled={formState==='sending'}>{formState==='sending'?'SENDING…':'SEND ENQUIRY →'}</button>{formState==='sent'&&<p className="form-status success">Thanks — your enquiry has been sent.</p>}{formState==='error'&&<p className="form-status error">We couldn't send that just now. Please email us directly.</p>}</form></div></section>

      <footer className="footer"><div className="footer-top"><span>UTTARA KARNATAKA PHOTOGRAPHY</span><span>KARNATAKA, INDIA</span></div><div className="footer-main"><div className="footer-brand"><p className="big">Let's make<br/><i>something real.</i></p></div><div><span className="footer-label">EXPLORE</span><a href="#gallery">WORK →</a><a href="#films">FILMS →</a><a href="#about">ABOUT →</a></div><div><span className="footer-label">STUDIO</span><span>KARNATAKA, INDIA</span><span>WEDDINGS / PORTRAITS / FILMS</span></div><div><span className="footer-label">SOCIAL</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="#contact-form">ENQUIRE ↗</a></div></div><div className="footer-bottom"><span>© 2026 UKP</span><span>UTTARA KARNATAKA</span><a href="#top">BACK TO TOP ↑</a></div></footer>

      {lightbox !== null && <div className="lightbox" onClick={() => setLightbox(null)}><button className="close" onClick={() => setLightbox(null)}>CLOSE ×</button>{typeof lightbox === 'object' ? <video className="lightbox-media" src={lightbox.film.src} poster={lightbox.film.poster} controls autoPlay playsInline onClick={e => e.stopPropagation()}/> : <><button className="viewer-arrow viewer-prev" onClick={e => {e.stopPropagation();setLightbox((lightbox - 1 + photos.length) % photos.length)}}>←</button><figure className="viewer-frame" onClick={e => e.stopPropagation()}><img className="lightbox-media" src={photos[lightbox]} alt=""/><figcaption><span>{String(lightbox + 1).padStart(2,'0')}</span><span>{String(lightbox + 1).padStart(2,'0')} / {photos.length}</span></figcaption></figure><button className="viewer-arrow viewer-next" onClick={e => {e.stopPropagation();setLightbox((lightbox + 1) % photos.length)}}>→</button></>}</div>}
    </main>
  )
}