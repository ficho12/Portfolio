/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2026 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
import { changeLanguage, getCurrentLanguage, t } from './i18n.js';

document.addEventListener('DOMContentLoaded', () => {
  setCurrentYear();
  initializeLanguageSwitcher();
  initializeThemeSwitcher();
  initializeMobileNav();
  initializeMediaDialog();
  initializePongDialog();
});

function setCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initializeLanguageSwitcher() {
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');

  const syncButtons = (activeLang) => {
    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === activeLang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  };

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      changeLanguage(lang).then(() => syncButtons(getCurrentLanguage()));
    });
  });

  syncButtons(getCurrentLanguage());
}

function initializeThemeSwitcher() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  const applyTheme = (theme) => {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);

    const icon = themeToggle.querySelector('.theme-icon');
    const text = themeToggle.querySelector('.theme-text');

    if (resolved === 'dark') {
      if (icon) icon.className = 'theme-icon bi bi-sun-fill';
      if (text) {
        text.setAttribute('data-i18n', 'nav.lightMode');
        text.textContent = t('nav.lightMode');
      }
    } else {
      if (icon) icon.className = 'theme-icon bi bi-moon-fill';
      if (text) {
        text.setAttribute('data-i18n', 'nav.darkMode');
        text.textContent = t('nav.darkMode');
      }
    }
  };

  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  });
}

function initializeMobileNav() {
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  if (!navToggle || !primaryNav) return;

  navToggle.addEventListener('click', () => {
    const open = primaryNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initializeMediaDialog() {
  const dialog = document.getElementById('mediaDialog');
  const dialogTitle = document.getElementById('mediaDialogTitle');
  const dialogBody = document.getElementById('mediaDialogBody');
  const closeBtn = document.getElementById('mediaCloseBtn');
  const fullscreenBtn = document.getElementById('mediaFullscreenBtn');

  if (!dialog || !dialogTitle || !dialogBody) return;

  document.querySelectorAll('[data-game], [data-video]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const titleKey = trigger.getAttribute('data-title-key');
      const titleText = titleKey ? t(titleKey) : 'Preview';
      dialogTitle.textContent = titleText;

      const frame = document.createElement('iframe');
      frame.title = titleText;
      frame.allow = 'autoplay; fullscreen; gamepad';
      frame.allowFullscreen = true;

      const gameSlug = trigger.getAttribute('data-game');
      const videoId = trigger.getAttribute('data-video');
      frame.src = gameSlug
        ? `assets/${gameSlug}/index.html`
        : `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

      dialogBody.replaceChildren(frame);
      dialog.showModal();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      dialogBody.requestFullscreen?.().catch(() => {});
    });
  }

  dialog.addEventListener('close', () => {
    dialogBody.replaceChildren();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        dialog.close();
      }
    }
  });
}

function initializePongDialog() {
  const dialog = document.getElementById('pongDialog');
  const canvas = document.getElementById('pongCanvas');
  const scoreEl = document.getElementById('pongScore');
  const startBtn = document.getElementById('pongStartBtn');
  const closeBtn = document.getElementById('pongCloseBtn');

  if (!dialog || !canvas || !scoreEl) return;

  const ctx = canvas.getContext('2d');
  const activeKeys = new Set();
  let running = false;
  let rafId = 0;
  let lastTime = 0;
  let playerY = 160;
  let cpuY = 160;
  let playerScore = 0;
  let cpuScore = 0;
  let ball = { x: 360, y: 200, vx: 290, vy: 120 };

  const resetBall = (dir = 1) => {
    ball = {
      x: 360,
      y: 200,
      vx: dir * 290,
      vy: (Math.random() - 0.5) * 240
    };
  };

  const draw = () => {
    ctx.fillStyle = '#080d14';
    ctx.fillRect(0, 0, 720, 400);

    ctx.strokeStyle = '#233042';
    ctx.setLineDash([6, 10]);
    ctx.beginPath();
    ctx.moveTo(360, 0);
    ctx.lineTo(360, 400);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(24, playerY, 10, 80);

    ctx.fillStyle = '#eef2f7';
    ctx.fillRect(686, cpuY, 10, 80);

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, 7, 0, Math.PI * 2);
    ctx.fill();
  };

  const step = (time) => {
    if (!running) return;
    const dt = Math.min((time - lastTime) / 1000 || 0.016, 0.035);
    lastTime = time;

    const down = activeKeys.has('s') || activeKeys.has('S') || activeKeys.has('ArrowDown') ? 1 : 0;
    const up = activeKeys.has('w') || activeKeys.has('W') || activeKeys.has('ArrowUp') ? 1 : 0;
    playerY = Math.max(0, Math.min(320, playerY + (down - up) * 360 * dt));

    const cpuCenter = cpuY + 40;
    cpuY = Math.max(0, Math.min(320, cpuY + Math.sign(ball.y - cpuCenter) * Math.min(Math.abs(ball.y - cpuCenter), 220 * dt)));

    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;

    if (ball.y < 7 || ball.y > 393) {
      ball.y = Math.max(7, Math.min(393, ball.y));
      ball.vy *= -1;
    }

    if (ball.vx < 0 && ball.x <= 41 && ball.x >= 20 && ball.y >= playerY && ball.y <= playerY + 80) {
      ball.x = 41;
      ball.vx = Math.abs(ball.vx) * 1.05;
      ball.vy = (ball.y - (playerY + 40)) * 7;
    }

    if (ball.vx > 0 && ball.x >= 679 && ball.x <= 701 && ball.y >= cpuY && ball.y <= cpuY + 80) {
      ball.x = 679;
      ball.vx = -Math.abs(ball.vx) * 1.05;
      ball.vy = (ball.y - (cpuY + 40)) * 7;
    }

    if (ball.x < 0 || ball.x > 720) {
      if (ball.x < 0) cpuScore += 1;
      else playerScore += 1;
      scoreEl.textContent = `${playerScore} : ${cpuScore}`;
      resetBall(ball.x < 0 ? 1 : -1);
    }

    draw();

    if (playerScore >= 5 || cpuScore >= 5) {
      running = false;
      const winKey = playerScore >= 5 ? 'game.pong.youWon' : 'game.pong.fizWon';
      scoreEl.textContent = `${playerScore} : ${cpuScore} — ${t(winKey)}`;
      return;
    }

    rafId = requestAnimationFrame(step);
  };

  const openPong = () => {
    dialog.showModal();
    resetBall();
    draw();
  };

  ['heroPongBtn', 'openPongBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', openPong);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('close', () => {
    running = false;
    cancelAnimationFrame(rafId);
    activeKeys.clear();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        dialog.close();
      }
    }
  });

  if (startBtn) {
    startBtn.addEventListener('click', () => {
      cancelAnimationFrame(rafId);
      playerScore = 0;
      cpuScore = 0;
      scoreEl.textContent = '0 : 0';
      resetBall();
      lastTime = 0;
      running = true;
      canvas.focus();
      rafId = requestAnimationFrame(step);
    });
  }

  window.addEventListener('keydown', (event) => {
    if (dialog.open && ['w', 'W', 's', 'S', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      activeKeys.add(event.key);
    }
  });

  window.addEventListener('keyup', (event) => activeKeys.delete(event.key));
  window.addEventListener('blur', () => activeKeys.clear());

  const movePaddle = (event) => {
    const rect = canvas.getBoundingClientRect();
    playerY = Math.max(0, Math.min(320, ((event.clientY - rect.top) / rect.height) * 400 - 40));
    if (!running) draw();
  };

  canvas.addEventListener('pointerdown', (event) => {
    canvas.setPointerCapture(event.pointerId);
    movePaddle(event);
  });

  canvas.addEventListener('pointermove', (event) => {
    if (event.buttons || event.pointerType === 'touch') {
      movePaddle(event);
    }
  });
}
