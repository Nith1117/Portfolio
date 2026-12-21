const viewer = document.getElementById('viewer');
const image = document.getElementById('viewer-img');
const caption = document.getElementById('viewer-caption');
let trigger;
document.querySelectorAll('.zoom').forEach(button => {
  button.addEventListener('click', () => {
    const source = button.querySelector('img');
    trigger = button;
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    caption.textContent = button.closest('figure').querySelector('figcaption').textContent;
    viewer.showModal();
  });
});
document.getElementById('close-viewer').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  }
});
viewer.addEventListener('close', () => {
  image.removeAttribute('src');
  if (trigger) trigger.focus();
});
