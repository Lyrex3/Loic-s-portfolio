// Mobile nav toggle
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
navToggle && navToggle.addEventListener('click', () => {
	nav.classList.toggle('open');
});

// Smooth scrolling for internal links
document.querySelectorAll('a.nav-link, a.link, .cta-row a').forEach(a=>{
	const href = a.getAttribute('href')||'';
	if(href.startsWith('#')){
		a.addEventListener('click', (e)=>{
			e.preventDefault();
			const target = document.querySelector(href);
			if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
			// close mobile nav
			if(nav.classList.contains('open')) nav.classList.remove('open');
		});
	}
});

// Active nav link on scroll
const navLinks = Array.from(document.querySelectorAll('a.nav-link'));
const sections = navLinks.map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

function onScroll(){
	const y = window.scrollY + 80;
	for(let i=sections.length-1;i>=0;i--){
		const s = sections[i];
		if(s.offsetTop <= y){
			navLinks.forEach(l=>l.classList.remove('active'));
			const match = navLinks.find(l=>l.getAttribute('href')===('#'+s.id));
			if(match) match.classList.add('active');
			break;
		}
	}
}
window.addEventListener('scroll', onScroll);
onScroll();

// Contact form (UI only — doesn't send email)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
if(form){
	form.addEventListener('submit', (e)=>{
		e.preventDefault();
		const name = document.getElementById('name').value.trim();
		const email = document.getElementById('email').value.trim();
		const message = document.getElementById('message').value.trim();
		if(!name || !email || !message){
			status.textContent = 'Please complete all fields.';
			return;
		}
		// Simulate sending
		const btn = document.getElementById('send');
		btn.disabled = true; btn.textContent = 'Sending...';
		setTimeout(()=>{
			btn.disabled = false; btn.textContent = 'Send message';
			status.textContent = 'Thanks — your message has been received (demo).';
			form.reset();
		}, 900);
	});
}

// Insert current year in footer
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Reveal-on-scroll using IntersectionObserver
const revealEls = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window && revealEls.length){
	const io = new IntersectionObserver((entries, obs)=>{
		entries.forEach(e=>{
			if(e.isIntersecting){
				e.target.classList.add('revealed');
				obs.unobserve(e.target);
			}
		});
	},{threshold:0.12});
	revealEls.forEach(el=>io.observe(el));
} else {
	// fallback: reveal all
	revealEls.forEach(el=>el.classList.add('revealed'));
}

