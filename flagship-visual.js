(() => {
  'use strict';

  // Tiny local subset for the existing gsap.to() calls. The assistant uses
  // only width and scale tweens, so keep those transitions native and local.
  if (!window.gsap) {
    const easing = { "power2.out": "cubic-bezier(.16,1,.3,1)", "power2.inOut": "cubic-bezier(.65,0,.35,1)", "power3.inOut": "cubic-bezier(.76,0,.24,1)", "power3.out": "cubic-bezier(.16,1,.3,1)", "sine.inOut": "cubic-bezier(.37,0,.63,1)" };
    window.gsap = {
      to(target, options = {}) {
        const nodes = typeof target === 'string' ? document.querySelectorAll(target) : target instanceof Element ? [target] : target;
        if (!nodes) return;
        const duration = Math.max(0, Number(options.duration) || 0) * 1000;
        const ease = easing[options.ease] || 'ease';
        for (const node of nodes) {
          const entries = Object.entries(options).filter(([key]) => key !== 'duration' && key !== 'ease');
          node.style.transition = entries.map(([key]) => (key === 'scale' ? 'scale' : key.replace(/[A-Z]/g, value => '-' + value.toLowerCase())) + ' ' + duration + 'ms ' + ease).join(', ');
          requestAnimationFrame(() => entries.forEach(([key, value]) => {
            if (key === 'scale') node.style.scale = String(value);
            else node.style[key] = typeof value === 'number' && key !== 'opacity' && key !== 'zIndex' ? value + 'px' : String(value);
          }));
        }
      }
    };
  }

  const boot = () => {
    const host = document.getElementById('main-interface');
    const visualizer = document.getElementById('ui-visualizer');
    if (!host || !visualizer || document.getElementById('flagship-field')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'flagship-field';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.firstChild);
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const rings = [0.27, 0.36, 0.47, 0.59, 0.72];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let tick = 0;
    let mode = 'idle';
    let stopped = false;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const updateMode = () => {
      const listening = visualizer.querySelector('.circle.listening') || document.getElementById('start-btn')?.classList.contains('listening');
      const speaking = visualizer.querySelector('.circle.speaking');
      mode = listening ? 'listening' : speaking ? 'speaking' : 'idle';
    };

    const draw = (time) => {
      if (stopped || !ctx) return;
      tick = time * (reducedMotion.matches ? 0.00004 : 0.00016);
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.47;
      const maxR = Math.min(width, height) * 0.43;
      const hue = mode === 'listening' ? '255, 197, 140' : mode === 'speaking' ? '169, 223, 255' : '113, 215, 246';

      const halo = ctx.createRadialGradient(cx, cy, maxR * .08, cx, cy, maxR * 1.35);
      halo.addColorStop(0, 'rgba(44, 113, 149, 0.10)');
      halo.addColorStop(.54, 'rgba(28, 77, 105, 0.045)');
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.lineWidth = 1;
      rings.forEach((scale, i) => {
        const breathing = reducedMotion.matches ? 0 : Math.sin(tick + i * .8) * 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, maxR * scale + breathing, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(' + hue + ',' + (i === 2 ? '.19' : '.095') + ')';
        ctx.setLineDash(i % 2 ? [2, 8] : []);
        ctx.lineDashOffset = -tick * 16 * (i % 2 ? -1 : 1);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      for (let i = 0; i < 72; i++) {
        const angle = i * Math.PI * 2 / 72;
        const inner = maxR * .72;
        const outer = inner + (i % 6 === 0 ? 11 : 4);
        const alpha = i % 6 === 0 ? .36 : .12;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
        ctx.strokeStyle = 'rgba(' + hue + ',' + alpha + ')';
        ctx.stroke();
      }

      const orbit = tick * 1.7;
      for (let i = 0; i < 3; i++) {
        const angle = orbit + i * Math.PI * 2 / 3;
        const radius = maxR * (.44 + i * .105);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 10);
        glow.addColorStop(0, 'rgba(' + hue + ',.58)');
        glow.addColorStop(1, 'rgba(' + hue + ',0)');
        ctx.fillStyle = glow;
        ctx.fillRect(x - 10, y - 10, 20, 20);
        ctx.fillStyle = 'rgba(224, 250, 255, .8)';
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
    };

    const observer = new MutationObserver(() => {
      updateMode();
      if (reducedMotion.matches) draw(performance.now());
    });
    observer.observe(visualizer, { attributes: true, subtree: true, attributeFilter: ['class'] });
    const button = document.getElementById('start-btn');
    if (button) observer.observe(button, { attributes: true, attributeFilter: ['class'] });

    const onMotionChange = () => {
      cancelAnimationFrame(frame);
      if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
      else draw(performance.now());
    };
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onMotionChange);
    else if (reducedMotion.addListener) reducedMotion.addListener(onMotionChange);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
    });
    window.addEventListener('pagehide', () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    }, { once: true });

    updateMode();
    resize();
    if (!reducedMotion.matches) frame = requestAnimationFrame(draw);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
