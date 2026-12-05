(function () {
  const links = document.querySelectorAll('.nav a');
  const sections = Array.from(links)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  let pinned = false;

  function setActive(id) {
    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
  }

  function onScroll() {
    if (pinned) return;
    const doc = document.documentElement;
    let current = sections[0].id;
    if (window.scrollY > 2) {
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = sections[sections.length - 1].id;
      } else {
        const marker = window.innerHeight / 3;
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= marker) current = section.id;
        }
      }
    }
    setActive(current);
  }

  function pin(id) {
    pinned = true;
    setActive(id);
  }

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      pin(id);
      target.scrollIntoView();
      history.replaceState(null, '', '#' + id);
    });
  });

  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((type) => {
    window.addEventListener(type, () => { pinned = false; }, { passive: true });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  if (sections.some((s) => '#' + s.id === location.hash)) {
    pin(location.hash.slice(1));
  } else {
    onScroll();
  }
})();
