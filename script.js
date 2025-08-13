// Year
document.getElementById('y').textContent = new Date().getFullYear();

/**
 * Offer registry (expandable)
 * key = data-offer value on buttons/links
 * url = base offer URL
 * s1   = default tag to separate EN traffic
 */
const OFFERS = {
  // Samsung S25 (appverification)
  kld9we: {
    url: 'https://appverification.net/cl/i/kld9we',
    s1: 'en'
  },
  // "A Surprising Day" (appinstallcheck)
  kldd6e: {
    url: 'https://appinstallcheck.com/cl/i/kldd6e',
    s1: 'en'
  }
};

// Pass through all incoming query params (utm, s1~s5, subid, etc.)
function buildDestUrl(base, defaults = {}) {
  const incoming = new URLSearchParams(window.location.search);
  const dest = new URL(base);

  // prefill defaults (e.g., s1=en)
  Object.entries(defaults).forEach(([k, v]) => {
    if (k && v && !incoming.has(k)) dest.searchParams.set(k, v);
  });

  // carry all incoming params through
  incoming.forEach((v, k) => dest.searchParams.set(k, v));
  return dest.toString();
}

// Attach URLs to all elements with data-offer
function wireOffers() {
  document.querySelectorAll('[data-offer]').forEach(el => {
    const key = el.getAttribute('data-offer');
    const spec = OFFERS[key];
    if (!spec) return;

    const href = buildDestUrl(spec.url, { s1: spec.s1 });
    if (el.tagName === 'A') {
      el.setAttribute('href', href);
      el.setAttribute('rel', 'nofollow noopener noreferrer');
      el.setAttribute('target', '_blank');
    } else {
      // for buttons (e.g., sticky)
      el.addEventListener('click', () => {
        window.open(href, '_blank', 'noopener,noreferrer');
      });
    }
  });
}

wireOffers();

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if(el){
      e.preventDefault();
      window.scrollTo({ top: el.offsetTop - 60, behavior: 'smooth' });
    }
  });
});

// Subtle nudge for in-app browsers (sticky CTA)
const stickyBtn = document.getElementById('primary-cta-sticky');
setTimeout(()=>{
  if (stickyBtn) stickyBtn.style.transform = 'translateY(-1px)';
  setTimeout(()=>{ if (stickyBtn) stickyBtn.style.transform = 'translateY(0)'; }, 120);
}, 3000);
