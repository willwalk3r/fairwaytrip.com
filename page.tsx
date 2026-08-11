'use client';
import {useState} from 'react';
import {MapPin,CalendarDays,Users,Flag,ArrowRight,CheckCircle2} from 'lucide-react';
import Link from 'next/link';

const destinations=['Gulf Shores, AL','Birmingham, AL','Prattville, AL','Point Clear, AL','Sylacauga, AL','Pensacola, FL','Destin, FL','Myrtle Beach, SC'];

export default function Home(){
 const [destination,setDestination]=useState('Gulf Shores, AL');
 const [date,setDate]=useState('2026-10-09');
 const [golfers,setGolfers]=useState('4');
 const [rounds,setRounds]=useState('3');
 const go=()=>{const q=new URLSearchParams({destination,date,golfers,rounds}); window.location.href='/trip?'+q.toString()};
 return <>
  <header><div className="container nav"><Link href="/" className="logo">fairway<span>trip</span></Link><nav className="navlinks"><Link href="/trip">Build a trip</Link><a href="#destinations">Destinations</a><a href="#how">How it works</a></nav><button className="ghost">Sign in</button></div></header>
  <main>
   <section className="hero"><div className="container heroGrid"><div><div className="eyebrow"><Flag size={13}/> Alabama + the Southeast</div><h1>Your entire golf trip. <em>One place.</em></h1><p className="heroCopy">Golf, stays, tee times and the little details that make a Southern weekend great — organized into one trip plan, with live provider pricing when connected.</p></div>
    <div className="builder"><div className="builderTop"><div><span className="eyebrow">Start planning</span><h2>Build your weekend</h2></div><span className="status"><span/> Provider-backed pricing</span></div>
     <div className="fields">
      <div className="field"><label><MapPin size={14}/> Destination</label><select value={destination} onChange={e=>setDestination(e.target.value)}>{destinations.map(d=><option key={d}>{d}</option>)}</select></div>
      <div className="field"><label><CalendarDays size={14}/> Start date</label><input type="date" value={date} onChange={e=>setDate(e.target.value)}/></div>
      <div className="field"><label><Users size={14}/> Golfers</label><input type="number" min="1" max="16" value={golfers} onChange={e=>setGolfers(e.target.value)}/></div>
      <div className="field"><label><Flag size={14}/> Rounds</label><input type="number" min="1" max="7" value={rounds} onChange={e=>setRounds(e.target.value)}/></div>
     </div><button className="cta full" onClick={go}>Build my trip <ArrowRight size={17}/></button>
     <div className="trust"><CheckCircle2 size={15}/> No commitment. Compare options before you book.</div>
    </div></div></section>
   <section className="cinematicHero" aria-label="Gulf Shores aerial preview">
    <div className="cinematicVideo" aria-hidden="true">
      <iframe
        src="https://www.youtube-nocookie.com/embed/UbbTjU_sDxw?autoplay=1&mute=1&controls=0&loop=1&playlist=UbbTjU_sDxw&playsinline=1&rel=0&modestbranding=1"
        title="Gulf Shores and Kiva Dunes aerial drone preview"
        allow="autoplay; encrypted-media; picture-in-picture"
        tabIndex={-1}
      />
    </div>
    <div className="cinematicShade" />
    <div className="container cinematicContent">
      <div className="eyebrow">A preview of your weekend</div>
      <h2>Wake up by the Gulf.<br/><em>Play through the dunes.</em></h2>
      <p>See the destination before you book it — beach, fairways and the kind of weekend Fairwaytrip is built to organize.</p>
      <div className="cinematicMeta"><span>Gulf Shores, Alabama</span><span>•</span><span>Kiva Dunes</span></div>
    </div>
   </section>
   <section className="visualIntro"><div className="container"><div className="visualIntroCopy"><div className="eyebrow">See the weekend before you book</div><h2>Beach mornings. Coastal fairways. <em>Southern nights.</em></h2><p className="muted">Fairwaytrip is designed to show you the whole experience — not just a tee time. Explore the beach, the courses and the stay before you choose your trip.</p></div><div className="heroGallery"><div className="galleryMain"><img src="/images/gulf-shores.webp" alt="Aerial view of Gulf Shores, Alabama"/><span>Gulf Shores, Alabama</span></div><div className="galleryStack"><div><img src="/images/peninsula.jpg" alt="Peninsula Golf and Racquet Club"/><span>Peninsula</span></div><div><img src="/images/peninsula.jpg" alt="Coastal Alabama golf"/><span>Coastal golf</span></div></div></div></div></section>
   <section className="section" id="destinations"><div className="container"><div className="sectionHead"><div><div className="eyebrow">Start close to home</div><h2>Golf weekends across the Southeast</h2></div><Link className="textLink" href="/trip">Explore all <ArrowRight size={15}/></Link></div><div className="cards destinationCards">{destinations.slice(0,3).map((x,i)=><Link href={'/trip?destination='+encodeURIComponent(x)+'&date='+date+'&golfers='+golfers+'&rounds='+rounds} className="card destination" key={x}><div className={'destinationImage d'+i}><span>{x}</span></div><div className="cardbody"><div className="pillRow"><span className="pill">Golf</span><span className="pill">Hotels</span><span className="pill">Travel</span></div><p className="muted">Build a complete weekend around the courses, resorts and towns golfers actually want to visit.</p><span className="textLink">Plan this trip <ArrowRight size={14}/></span></div></Link>)}</div></div></section>
   <section className="section light" id="how"><div className="container"><div className="eyebrow">How it works</div><h2>From “let's play somewhere” to booked.</h2><div className="cards steps"><div className="card"><div className="cardbody"><div className="step">01</div><h3>Tell us the weekend</h3><p className="muted">Destination, dates, group size and how much golf you want.</p></div></div><div className="card"><div className="cardbody"><div className="step">02</div><h3>Build the trip</h3><p className="muted">Compare live flight and stay options while tee times are organized around your schedule.</p></div></div><div className="card"><div className="cardbody"><div className="step">03</div><h3>Book it together</h3><p className="muted">Select the pieces, review one itinerary and keep every reservation in one place.</p></div></div></div></div></section>
  </main><footer className="footer"><div className="container"><span>© 2026 Fairwaytrip</span><span>Golf travel, all together.</span></div></footer>
 </>;
}
