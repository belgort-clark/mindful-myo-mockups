// The menu is a native <details>, so it works without this. This adds Escape and close-on-choose.
const m = document.querySelector('.menu');
if (m) {
  m.addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; m.querySelector('summary').focus(); } });
  m.addEventListener('click', e => { if (e.target.closest('a')) m.open = false; });
  m.addEventListener('focusout', e => { if (e.relatedTarget && !m.contains(e.relatedTarget)) m.open = false; });
}
