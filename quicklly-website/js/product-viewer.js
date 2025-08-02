/* ===== PRODUCT DETAIL 360° PREVIEW (NO EXTERNAL LIBRARY) ===== */

(function () {
  /* only run on product pages that have a preview container */
  const container = document.querySelector('#product-viewer');
  if (!container) return;

  /* create rotating image element */
  const img = container.querySelector('img');
  if (!img) return;

  /* basic drag-rotate variables */
  let isDown = false;
  let startX = 0;
  let rotationY = 0;

  /* mouse / touch events */
  container.addEventListener('mousedown', startDrag);
  container.addEventListener('touchstart', startDrag, { passive: false });
  window.addEventListener('mousemove', drag);
  window.addEventListener('touchmove', drag, { passive: false });
  window.addEventListener('mouseup', endDrag);
  window.addEventListener('touchend', endDrag);

  function startDrag(e) {
    isDown = true;
    startX = (e.clientX || e.touches[0].clientX) - rotationY;
    container.style.cursor = 'grabbing';
    e.preventDefault();
  }

  function drag(e) {
    if (!isDown) return;
    const x = e.clientX || e.touches[0].clientX;
    rotationY = x - startX;
    updateTransform();
    e.preventDefault();
  }

  function endDrag() {
    isDown = false;
    container.style.cursor = 'grab';
  }

  function updateTransform() {
    /* smooth 3-D rotation illusion */
    container.style.transform = `perspective(1000px) rotateY(${rotationY}deg)`;
  }

  /* initial style */
  container.style.transformStyle = 'preserve-3d';
  container.style.cursor = 'grab';
})();