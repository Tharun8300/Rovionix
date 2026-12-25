(() => {
  document.documentElement.classList.add('rx-js');
  const menu = document.querySelector('.rx-menu');
  const links = document.querySelector('.rx-links');
  if (menu && links) {
    const closeMenu = () => {
      links.classList.remove('rx-open');
      menu.setAttribute('aria-expanded','false');
    };
    menu.addEventListener('click', () => {
      const open = links.classList.toggle('rx-open');
      menu.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', e => { if(e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => {
      if(e.key==='Escape' && links.classList.contains('rx-open')){
        closeMenu(); menu.focus();
      }
    });
    window.matchMedia('(min-width:901px)').addEventListener('change', e => {if(e.matches) closeMenu();});
  }
  const sectors = [
    ['Retail & commerce','A clearer digital storefront','Present products, opening hours and enquiries in one easy-to-use place. A mobile-friendly site helps customers find your business and take the next step.'],
    ['Education & training','Make programmes easier to discover','Organise courses, schedules and enquiry information so students and parents can quickly find what they need.'],
    ['Professional services','Build trust before the first meeting','Explain your expertise, approach and contact options through a clear website designed for prospective clients.'],
    ['Manufacturing & B2B','Present capabilities to business buyers','Showcase your capabilities, product information and enquiry routes with pages structured for procurement teams.']
  ];
  document.querySelectorAll('[data-sector]').forEach(button => button.addEventListener('click', () => {
    const [label,title,description] = sectors[Number(button.dataset.sector)];
    document.querySelectorAll('[data-sector]').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
    document.querySelector('#sector-label').textContent=label;
    document.querySelector('#sector-title').textContent=title;
    document.querySelector('#sector-description').textContent=description;
    const industryImages=['retail','education','professional','manufacturing'];
    const industryPages=['industry-retail','industry-education','industry-professional','industry-manufacturing'];
    document.querySelector('#sector-image').src='/images/'+industryImages[Number(button.dataset.sector)]+'.jpg';
    document.querySelector('#sector-detail').href='/'+industryPages[Number(button.dataset.sector)];
    document.querySelector('#sector-contact').href='/contact?topic='+encodeURIComponent(label);
  }));
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const filter=button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=filter!=='All' && card.dataset.category!==filter;});
  }));
  const topic=new URLSearchParams(location.search).get('topic');
  const message=document.querySelector('#contact-form textarea[name=message]');
  if (topic && message && !message.value) message.value='I would like to enquire about '+topic+'.\n';
  const pages=[
    ['Website design','/website-design','How it works ROVIONIX'],
    ['Website development','/website-development','How it works ROVIONIX'],
    ['Website hosting','/website-hosting','How it works ROVIONIX'],
    ['Ongoing support','/ongoing-support','How it works ROVIONIX'],
    ['Retail & commerce','/industry-retail','Industry guide'],
    ['Education & training','/industry-education','Industry guide'],
    ['Professional services','/industry-professional','Industry guide'],
    ['Manufacturing & B2B','/industry-manufacturing','Industry guide'],
    ['Home','/','ROVIONIX IT solutions website design development hosting'],
    ['Services','/services','Website design development hosting support'],
    ['Industries','/industries','Retail education training professional services manufacturing B2B'],
    ['Insights','/insights','Guides articles website planning hosting'],
    ['Website planning','/insight-website-planning','Prepare a business website brief'],
    ['Hosting basics','/insight-hosting-basics','Choose website hosting'],
    ['B2B websites','/insight-b2b-website','Business buyers website'],
    ['About','/about','Founder company Nalgonda'],
    ['Careers','/careers','Jobs work design development interest'],
    ['Contact','/contact','Enquiry email phone consultation']
  ];
  const dialog=document.createElement('dialog');
  dialog.className='rx-dialog';
  dialog.setAttribute('aria-label','Search ROVIONIX');
  dialog.innerHTML='<div class="rx-dialog-head"><h2>Search ROVIONIX</h2><button type="button" class="rx-search" aria-label="Close search">Close</button></div><input type="search" aria-label="Search pages" placeholder="Search services, insights…"><ul class="rx-results" aria-live="polite"></ul>';
  document.body.append(dialog);
  const input=dialog.querySelector('input'), results=dialog.querySelector('ul');
  function render(){
    const q=input.value.trim().toLowerCase();
    const matches=pages.filter(p=>!q||p.join(' ').toLowerCase().includes(q));
    results.replaceChildren();
    if(!matches.length){const li=document.createElement('li');li.textContent='No matching pages.';results.append(li);}
    matches.forEach(([title,url])=>{const li=document.createElement('li'),a=document.createElement('a');a.href=url;a.textContent=title+' ↗';li.append(a);results.append(li);});
  }
  document.querySelectorAll('.rx-search').forEach(button=>{
    if(!dialog.contains(button))button.addEventListener('click',()=>{input.value='';render();dialog.showModal();input.focus();});
  });
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  input.addEventListener('input',render);
})();
