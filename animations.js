(() => {
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const image = hero.querySelector('picture img');
  const canvas = hero.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 680px)');
  const slowDevice = (navigator.hardwareConcurrency || 8) <= 4 ||
    (navigator.deviceMemory || 8) <= 4 || navigator.connection?.saveData;
  const textures = ['blush', 'dusty-rose', 'raspberry', 'peach', 'burgundy', 'cream'];
  const context = canvas.getContext('2d');
  const random = (min, max) => min + Math.random() * (max - min);
  const runningAnimations = new Set();

  let sprites = [];
  let petals = [];
  let frame = 0;
  let previous = 0;
  let width = 0;
  let height = 0;
  let elapsed = 0;
  let copyLeft = 0;
  let copyRight = 0;
  let visible = false;
  let started = false;
  let loadingTextures = false;

  function limit() {
    if (compact.matches) return slowDevice ? 4 : 6;
    return slowDevice ? 10 : 14;
  }

  function weight(depth, from, to) {
    return from + (to - from) * depth;
  }

  function seed(petal, index, initial) {
    const depth = [0.22, 0.56, 0.94][index % 3];
    const edge = index % 5 === 0;
    const side = compact.matches ? .76 : .58;
    Object.assign(petal, {
      sprite: sprites[Math.floor(random(0, sprites.length))][depth > .8 ? 1 : 0],
      depth,
      x: edge ? random(0, copyLeft * .72) : width * random(side, 1.035),
      y: initial ? random(-height * .18, height * .86) : -random(22, 68),
      sway: random(9, 34),
      phase: random(0, Math.PI * 2),
      velocity: random(9, 24),
      terminal: weight(depth, 34, 92) * random(.82, 1.22),
      wind: random(-18, 16),
      spin: random(-1.4, 1.4),
      tilt: random(1.1, 2.9),
      angle: random(0, Math.PI * 2),
      size: weight(depth, 13, compact.matches ? 29 : 39) * random(.72, 1.32),
      opacity: weight(depth, .48, .91) * random(.86, 1),
      age: 0,
      wait: initial ? random(0, .58) : random(.24, 1.15),
      side: edge ? -1 : 1
    });
  }

  function resize() {
    const bounds = hero.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    const copy = hero.querySelector('#intro').getBoundingClientRect();
    copyLeft = copy.left - bounds.left;
    copyRight = copy.right - bounds.left;
    const ratio = Math.min(devicePixelRatio || 1, slowDevice ? 1 : 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (sprites.length) {
      petals = Array.from({length: limit()}, (_, index) => {
        const petal = {};
        seed(petal, index, true);
        return petal;
      });
    }
  }

  function draw(now) {
    const dt = previous ? Math.min((now - previous) / 1000, .042) : .016;
    previous = now;
    elapsed += dt;
    context.clearRect(0, 0, width, height);
    const breeze = Math.sin(elapsed * .52) * 10 + Math.sin(elapsed * .19) * 6;
    for (const [index, petal] of petals.entries()) {
      if (petal.wait > 0) {
        petal.wait -= dt;
        continue;
      }
      petal.age += dt;
      // Downward acceleration eases into a depth-dependent terminal speed.
      petal.velocity += (petal.terminal - petal.velocity) * Math.min(1, dt * 1.25);
      petal.y += petal.velocity * dt;
      petal.x += (breeze + petal.wind) * dt;
      if (petal.y > height + petal.size || petal.x < -width * .18 || petal.x > width * 1.18) {
        seed(petal, index, false);
        if (elapsed > 7 && index >= Math.ceil(limit() * .65)) petal.wait += random(3, 10);
        continue;
      }
      const wobble = petal.age * petal.tilt + petal.phase;
      const x = petal.x + Math.sin(wobble) * petal.sway;
      const y = petal.y + Math.cos(wobble) * 4;
      const horizontalClear = petal.side < 0
        ? Math.max(0, Math.min(1, (copyLeft - x - petal.size / 2) / 22))
        : Math.max(0, Math.min(1, (x - Math.max(width * .54, copyRight) - petal.size / 2) / 31));
      const textClear = compact.matches && petal.side < 0
        ? Math.max(0, Math.min(1, (y / height - .61) * 8)) : 1;
      const alpha = petal.opacity * horizontalClear * textClear * Math.min(1, petal.age * 2.8);
      if (alpha < .025) continue;
      const roll = Math.cos(wobble);
      const pitch = .58 + .42 * Math.abs(Math.sin(wobble * .63));
      context.save();
      context.translate(x, y);
      context.rotate(petal.angle + petal.spin * petal.age + Math.sin(wobble) * .48);
      context.scale(Math.sign(roll) * Math.max(.12, Math.abs(roll)), pitch);
      context.globalAlpha = alpha * (.71 + Math.abs(roll) * .29);
      context.drawImage(petal.sprite, -petal.size / 2, -petal.size / 2, petal.size, petal.size);
      context.restore();
    }
    frame = requestAnimationFrame(draw);
  }

  async function cacheTextures() {
    if (loadingTextures) return;
    loadingTextures = true;
    const cached = await Promise.all(textures.map(async name => {
      const texture = new Image();
      texture.src = 'assets/petals/' + name + '.svg';
      try {
        await texture.decode();
      } catch {
        return null;
      }
      return [0, .8].map(blur => {
        const sprite = document.createElement('canvas');
        sprite.width = sprite.height = 64;
        const painter = sprite.getContext('2d');
        if (blur) painter.filter = 'blur(' + blur + 'px)';
        painter.drawImage(texture, 3, 6, 58, 51);
        return sprite;
      });
    }));
    sprites = cached.filter(Boolean);
    if (sprites.length) resize();
    syncMotion();
  }

  function syncMotion() {
    const active = visible && !document.hidden && !reduced.matches;
    hero.classList.toggle('hero-paused', !active);
    if (started && active && !loadingTextures && context) cacheTextures();
    if (started && active && sprites.length && !frame) frame = requestAnimationFrame(draw);
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      context.clearRect(0, 0, width, height);
    }
    if (reduced.matches) {
      root.classList.remove('intro-pending');
      for (const animation of runningAnimations) animation.cancel();
    }
  }

  function showHero() {
    if (started) return;
    started = true;
    hero.classList.remove('is-loading');
    hero.classList.add('hero-moving', 'hero-enter');
    root.classList.add('intro-release');
    setTimeout(() => {
      root.classList.remove('intro-pending', 'intro-release');
    }, 840);
    setTimeout(() => hero.classList.remove('hero-enter'), 1200);
    syncMotion();
  }

  if (!root.classList.contains('intro-pending') && !image.complete && !reduced.matches) {
    hero.classList.add('is-loading');
  }
  image.addEventListener('load', () => hero.classList.remove('is-loading'), {once: true});
  image.addEventListener('error', () => hero.classList.remove('is-loading'), {once: true});
  // A failed or slow image must never hold the introduction open.
  image.decode().then(showHero, () => {
    if (image.complete) showHero();
    else {
      image.addEventListener('load', showHero, {once: true});
      image.addEventListener('error', showHero, {once: true});
    }
  });
  setTimeout(showHero, 535);
  const dismissIntro = () => root.classList.remove('intro-pending');
  document.addEventListener('pointerdown', dismissIntro, {once: true, capture: true});
  document.addEventListener('focusin', dismissIntro, {once: true, capture: true});

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe(hero);
  if (context) {
    const dimensions = new ResizeObserver(resize);
    dimensions.observe(hero);
    dimensions.observe(hero.querySelector('#intro'));
  }
  document.addEventListener('visibilitychange', syncMotion);
  reduced.addEventListener('change', syncMotion);

  function animate(element, keyframes, options, done = () => {}) {
    const animation = element.animate(keyframes, options);
    runningAnimations.add(animation);
    const cleanup = () => {
      runningAnimations.delete(animation);
      done();
    };
    animation.finished.then(cleanup, cleanup);
  }

  const ease = 'cubic-bezier(.22,.65,.28,1)';
  const reveals = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(({target}, index) => {
      reveals.unobserve(target);
      if (!reduced.matches && !target.matches(':focus-within')) {
        animate(target, [
          {opacity: .62, translate: '0 12px'},
          {opacity: 1, translate: '0 0'}
        ], {duration: 540, delay: Math.min(index * 45, 105), easing: ease, fill: 'backwards'});
      }
    });
  }, {threshold: .12});
  function watch(container, selector) {
    container.querySelectorAll(selector).forEach(element => reveals.observe(element));
    new MutationObserver(records => {
      for (const {addedNodes, removedNodes} of records) {
        for (const node of removedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE || container.contains(node)) continue;
          if (node.matches(selector)) reveals.unobserve(node);
          node.querySelectorAll(selector).forEach(element => reveals.unobserve(element));
        }
        for (const node of addedNodes) {
          if (node.nodeType !== Node.ELEMENT_NODE || !container.contains(node)) continue;
          if (node.matches(selector)) reveals.observe(node);
          node.querySelectorAll(selector).forEach(element => reveals.observe(element));
        }
      }
    }).observe(container, {childList: true});
  }
  watch(document.querySelector('#product-grid'), '.card');
  watch(document.querySelector('#categories'), '.photo');

  function decorate(element, parent, x, y, size) {
    element.classList.add('motion-decoration');
    element.setAttribute('aria-hidden', 'true');
    Object.assign(element.style, {
      left: x + 'px', top: y + 'px', width: size + 'px', height: size + 'px'
    });
    parent.append(element);
  }

  document.addEventListener('malar:wishlist', ({detail: button}) => {
    if (!button || reduced.matches) return;
    animate(button.querySelector('svg'), [{scale: 1}, {scale: 1.19}, {scale: 1}],
      {duration: 320, easing: ease});
    const rect = button.getBoundingClientRect();
    const host = button.closest('dialog') || document.body;
    for (let i = 0; i < 5; i++) {
      const petal = new Image();
      petal.alt = '';
      petal.src = 'assets/petals/' + textures[i] + '.svg';
      decorate(petal, host, rect.left + rect.width / 2 - 4, rect.top + rect.height / 2 - 4, 8);
      const angle = (i - 2) * .52;
      animate(petal, [
        {transform: 'scale(.4)', opacity: 1},
        {transform: 'translate(' + (Math.sin(angle) * 39) + 'px,' +
          (-Math.cos(angle) * 36) + 'px) rotate(110deg) scale(.7)', opacity: 0}
      ], {duration: 420 + i * 18, easing: ease}, () => petal.remove());
    }
  });

  document.addEventListener('malar:bag', ({detail}) => {
    if (reduced.matches) return;
    const buttons = [...document.querySelectorAll('header [data-act="bag"], #dock [data-act="bag"]')];
    const target = buttons.find(button => button.getClientRects().length && button.closest('#dock')) || buttons[0];
    for (const button of buttons) {
      const badge = button.querySelector('.count');
      if (badge) animate(badge, [{scale: .84}, {scale: 1.15}, {scale: 1}], {duration: 320, easing: ease});
    }
    if (!detail?.photo || !detail.bounds.width) return;
    const panel = document.querySelector('#panel');
    const bagItem = detail.inPanel && panel.querySelector('[data-bag-item="' + detail.item + '"] .photo');
    const source = detail.bounds;
    const destination = (bagItem || target).getBoundingClientRect();
    const size = Math.min(64, source.width);
    const x = source.left + (source.width - size) / 2;
    const y = source.top + (source.height - size) / 2;
    const dx = destination.left + destination.width / 2 - x - size / 2;
    const dy = destination.top + destination.height / 2 - y - size / 2;
    const flower = detail.photo.cloneNode();
    flower.classList.add('bag-flight');
    decorate(flower, bagItem ? panel : document.body, x, y, size);
    animate(flower, [
      {transform: 'translate(0,0) scale(1)', opacity: .95},
      {transform: 'translate(' + dx * .47 + 'px,' + (dy * .45 - 26) + 'px) scale(.62)', opacity: .88},
      {transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.16)', opacity: 0}
    ], {duration: 530, easing: ease}, () => flower.remove());
  });
})();
