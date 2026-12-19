import React from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight,Menu,X,Code2,ShieldCheck,Cloud,Workflow,Check,ArrowRight,ChevronDown,Mail,MapPin} from 'lucide-react';
import './style.css';

function App() {
  const [menu, setMenu] = React.useState(false);
  const [faq, setFaq] = React.useState(-1);
  const [sent, setSent] = React.useState(false);
  const [projectMessage, setProjectMessage] = React.useState('');

  const chooseService = (serviceName) => {
    setProjectMessage(`I’m interested in ${serviceName.toLowerCase()}.`);
    setMenu(false);
    document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
  };

  const services = [
    ['01','Website design','Professional, mobile-friendly websites built to introduce your business and reach new customers.','code'],
    ['02','Website development','Fast, reliable websites tailored to your services, brand, and business goals.','cloud'],
    ['03','Website hosting','Secure, dependable hosting to keep your website online and running smoothly.','shield'],
    ['04','Ongoing website support','Updates, maintenance, and practical help as your business grows.','flow']
  ];
  const icons = [Code2,Cloud,ShieldCheck,Workflow];
  const faqs = [
    ['What happens in the first consultation?','We learn about your goals and current systems, then suggest practical next steps. The introductory conversation is free.'],
    ['Who do you work with?','We work with businesses and B2B teams that need a professional website and dependable hosting.'],
    ['How do projects get priced?','Scope, timeline, and pricing are confirmed in a written proposal after we understand your requirements.']
  ];

  return <>
    <header>
      <a href="#home" className="brand"><img src="./rovionix-logo.jpeg"/><span>ROVIONIX<small>INNOVATION · INTELLIGENCE · EVOLUTION</small></span></a>
      <button className="menubtn" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? 'open' : ''}>
        <a href="#services" onClick={() => setMenu(false)}>Services</a>
        <a href="#about" onClick={() => setMenu(false)}>About</a>
        <a href="#process" onClick={() => setMenu(false)}>How we work</a>
        <a className="navcta" href="#contact" onClick={() => setMenu(false)}>Let’s talk <ArrowUpRight size={16}/></a>
      </nav>
    </header>
    <main id="home">
      <section className="hero">
        <div className="glow"></div>
        <div className="hero-copy">
          <span className="eyebrow"><i/> TECHNOLOGY THAT MOVES YOU FORWARD</span>
          <h1>Build smarter.<br/>Move <em>faster.</em></h1>
          <p>We create, develop, and host websites for businesses. ROVIONIX helps B2B teams build a clear online presence and keep it running smoothly.</p>
          <div className="actions">
            <a className="primary" href="#contact">Let’s build together <ArrowUpRight size={17}/></a>
            <a className="textlink" href="#services">Explore services <ArrowRight size={16}/></a>
          </div>
          <div className="trusted"><span className="avatars">R<span>V</span></span><span>Built for the next generation<br/><b>of ambitious businesses</b></span></div>
        </div>
        <div className="hero-art">
          <div className="orb orb1"></div><div className="orb orb2"></div><div className="orbit"></div>
          <div className="art-card"><span className="art-label">YOUR NEXT CHAPTER</span><div className="chart"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="art-footer"><b>Growth, engineered.</b><span className="live"><i/> READY TO SCALE</span></div></div>
          <div className="float-tag tag-top"><span>↗</span> Ideas into impact</div>
          <div className="float-tag tag-bottom"><span className="dotblue"/> Intelligent by design</div>
          <span className="cross c1">✳</span><span className="cross c2">✳</span>
        </div>
        <span className="hero-index">01 / 04</span>
      </section>
      <section id="services" className="services section">
        <div className="section-head">
          <div><span className="eyebrow">WHAT WE DO</span><h2>Websites built<br/>for <em>business.</em></h2></div>
          <p>From website design to hosting and ongoing support, we make it easier for your business to get online.</p>
        </div>
        <div className="service-grid">
          {services.map((s,i) => {
            const I = icons[i];
            return (
              <button className="service" type="button" onClick={() => chooseService(s[1])} key={s[0]}>
                <span className="service-num">{s[0]}</span>
                <span className="service-icon"><I size={21}/></span>
                <h3>{s[1]}</h3>
                <p>{s[2]}</p>
                <span className="service-arrow"><ArrowUpRight size={18}/></span>
              </button>
            );
          })}
        </div>
      </section>
      <section id="about" className="about section">
        <div className="about-mark">R<span>↗</span></div>
        <div><span className="eyebrow">A DIFFERENT KIND OF IT PARTNER</span><h2>Good technology<br/>starts with <em>listening.</em></h2><p>ROVIONIX helps businesses create a professional online presence. We design, develop, and host websites, with straightforward support to help keep them useful and up to date. We work with B2B teams and make the process clear from the first conversation.</p><a className="textlink" href="#contact">Meet your next tech partner <ArrowRight size={16}/></a></div>
      </section>
      <section id="process" className="process section">
        <span className="eyebrow">SIMPLE BY DESIGN</span><h2>From challenge to <em>change.</em></h2>
        <div className="steps"><div><b>01</b><h3>Listen</h3><p>We start with your goals, your team, and the problems worth solving.</p></div><div><b>02</b><h3>Plan</h3><p>A clear, tailored proposal gives you the scope, timeline, and next steps.</p></div><div><b>03</b><h3>Build & grow</h3><p>We deliver together, then keep improving as your business evolves.</p></div></div>
      </section>
      <section className="faq section">
        <div><span className="eyebrow">GOOD QUESTIONS</span><h2>Before we<br/><em>get started.</em></h2></div>
        <div className="faq-list">{faqs.map((q,i) => <button className={'faq-item '+(faq===i?'active':'')} onClick={() => setFaq(faq===i?-1:i)} key={q[0]}><span><b>{q[0]}</b>{faq===i&&<p>{q[1]}</p>}</span><ChevronDown size={18}/></button>)}</div>
      </section>
      <section id="contact" className="contact section">
        <div><span className="eyebrow">WE’RE HERE TO HELP</span><h2>Let’s make<br/><em>something matter.</em></h2><p>Need a website for your business? Tell us what you have in mind and get in touch.</p><div className="contact-detail"><Mail size={16}/><a href="mailto:support@rovionix.in">support@rovionix.in</a></div><div className="contact-detail"><MapPin size={16}/> 4-10-536 Sai Nager, Road No. 1,<br/> Nalgonda, Telangana, India 508001</div><div className="contact-detail"><a href="tel:+917337222490">+91 73372 22490</a></div></div>
        <form onSubmit={e => {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          const subject = encodeURIComponent(`Website enquiry from ${d.get('name')}`);
          const body = encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\nProject details:\n${d.get('message')}`);
          window.location.href = `mailto:support@rovionix.in?subject=${subject}&body=${body}`;
          setSent(true);
        }}>
          <label>Your name<input name="name" required placeholder="Your name"/></label>
          <label>Work email<input name="email" required type="email" placeholder="you@company.com"/></label>
          <label>How can we help?<textarea name="message" required value={projectMessage} onChange={e => setProjectMessage(e.target.value)} placeholder="Tell us about the website you need…" rows="3"/></label>
          <button className="primary" type="submit">{sent?'Opening your email app…':'Send your message'} {sent?<Check size={16}/>:<ArrowUpRight size={17}/>}</button>
          <small className="form-note">Your email app will open with your enquiry addressed to our team.</small>
        </form>
      </section>
    </main>
    <footer><a href="#home" className="footerbrand">ROVIONIX<span>™</span></a><span>INNOVATION · INTELLIGENCE · EVOLUTION</span><a href="#home">Back to top ↑</a><small>© 2026 ROVIONIX. Website design, development & hosting.</small></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);

