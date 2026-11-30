(() => {
  const patterns = {
    // A spruce from the landscape of Latvian folk legends.
    'visual-teikas': [
      '....+....', '...###...', '..#####..', '...#+#...', '..#####..',
      '.#######.', '..##+##..', '#########', '....#....',
    ],
    // An owl character: a watchful reader of old manuscripts.
    'visual-aira': [
      '.#.....#.', '.#######.', '##.#.#.##', '##+#.#+##', '.###+###.',
      '.##.#.##.', '.#######.', '..#####..', '..#...#..',
    ],
    // The Digital Humanities LV mark: two eyes above a rounded D and H.
    'visual-dh': [
      '.+.....+.', '.........', '#########', '##.....##', '.#######.',
      '.........', '#########', '....#....', '#########',
    ],
    // The ResearchGames network cube, with seven highlighted vertices.
    'visual-games': [
      '....+....', '..#.#.#..', '+...#...+', '#.#.#.#.#', '#...+...#',
      '#.#.#...#', '+...#...+', '..#.#.#..', '....+....',
    ],
  };
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const ns = 'http://www.w3.org/2000/svg';

  document.querySelectorAll('.resource-dot-art').forEach(art => {
    const pattern = patterns[Object.keys(patterns).find(key => art.classList.contains(key))];
    if (!pattern) return;
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 120 120');
    svg.setAttribute('focusable', 'false');
    const pixels = [];
    pattern.forEach((row, r) => [...row].forEach((value, c) => {
      if (value === '.') return;
      const rect = document.createElementNS(ns, 'rect');
      const x = 16 + c * 11, y = 16 + r * 11;
      const size = value === '+' ? 6 : 5;
      rect.setAttribute('x', x - size / 2);
      rect.setAttribute('y', y - size / 2);
      rect.setAttribute('width', size);
      rect.setAttribute('height', size);
      const tone = value === '+' ? .94 : .66;
      rect.setAttribute('opacity', tone);
      svg.append(rect);
      pixels.push({rect, x, y, tone, dx: 0, dy: 0});
    }));
    art.replaceChildren(svg);
    art.classList.add('resource-magnetic-art');
    const card = art.closest('.resource-card') || art;

    let pointer = null, frame = 0, previous = 0;
    let direction = {x: 1, y: 0}, magnet = {x: 60, y: 60};
    let progress = 0, target = 0;
    const clamp = n => Math.max(0, Math.min(1, n));
    const project = p => (p.x - 60) * direction.x + (p.y - 60) * direction.y;
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    function draw(now) {
      frame = 0;
      const dt = Math.min(50, previous ? now - previous : 16);
      const blend = 1 - Math.exp(-dt / 145);
      previous = now;
      progress += (target - progress) * (1 - Math.exp(-dt / 210));
      if (Math.abs(target - progress) < .001) progress = target;
      if (pointer) {
        magnet.x += (pointer.x - magnet.x) * blend;
        magnet.y += (pointer.y - magnet.y) * blend;
      }
      let moving = progress !== target;
      for (const p of pixels) {
        const x = magnet.x - p.x, y = magnet.y - p.y;
        const distance = Math.hypot(x, y);
        const depth = (project(p) + 60) / 120 + .06 * Math.sin(p.x * .31 + p.y * .19);
        const wave = clamp((progress - depth) / .24);
        const reach = clamp((Math.hypot(magnet.x - 60, magnet.y - 60) - 42) / 80);
        const pull = wave * (Math.exp(-distance / 85) * .78 * (1 - reach) + reach * .92);
        const scatter = wave * Math.sin(p.x * .62 + p.y * .41) * 11;
        const dx = x * pull - direction.y * scatter;
        const dy = y * pull + direction.x * scatter;
        p.dx += (dx - p.dx) * blend;
        p.dy += (dy - p.dy) * blend;
        if (Math.hypot(dx - p.dx, dy - p.dy) > .04) moving = true;
        else { p.dx = dx; p.dy = dy; }
        p.rect.setAttribute('transform', `translate(${p.dx.toFixed(2)} ${p.dy.toFixed(2)})`);
        p.rect.setAttribute('opacity', (p.tone * (1 - wave * .38)).toFixed(2));
      }
      if (moving) schedule();
      else previous = 0;
    }

    const move = event => {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
      if (!pointer) {
        const length = Math.hypot(point.x - 60, point.y - 60);
        direction = length < 1 ? {x: 1, y: 0} : {x: (60 - point.x) / length, y: (60 - point.y) / length};
        magnet = {x: point.x, y: point.y};
        progress = 0;
      }
      pointer = point;
      const outside = Math.hypot(point.x - 60, point.y - 60) > 65;
      target = outside ? 1.28 : .38 + .62 * clamp((project(point) + 55) / 95);
      schedule();
    };
    card.addEventListener('pointerenter', move);
    card.addEventListener('pointermove', move);
    const release = () => {
      if (!pointer) return;
      pointer = null;
      target = 0;
      schedule();
    };
    card.addEventListener('pointerleave', release);
    card.addEventListener('pointercancel', release);
    motion.addEventListener('change', () => {
      if (motion.matches) return;
      cancelAnimationFrame(frame);
      frame = previous = 0;
      progress = target = 0;
      pointer = null;
      for (const p of pixels) {
        p.dx = p.dy = 0;
        p.rect.removeAttribute('transform');
        p.rect.setAttribute('opacity', p.tone);
      }
    });
  });
})();
