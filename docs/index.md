---
hide:
  - navigation
  - toc
---

<div id="terminal">
  <div id="terminal-body">
    <p class="t-line"><span class="t-prompt">splaidex@portfolio:~$</span> <span class="t-cmd" id="cmd1"></span><span class="t-cursor" id="cur1">█</span></p>
    <div id="output1" style="display:none">
      <p class="t-output t-highlight">Python-разработчик. Vibe-coder. Строю инструменты.</p>
    </div>
    <p class="t-line" id="line2" style="display:none"><span class="t-prompt">splaidex@portfolio:~$</span> <span class="t-cmd" id="cmd2"></span><span class="t-cursor" id="cur2">█</span></p>
    <div id="output2" style="display:none">
      <p class="t-output t-highlight">PyQt6 · Telegram-боты · API · CUDA · Автоматизация</p>
    </div>
    <p class="t-line" id="line3" style="display:none"><span class="t-prompt">splaidex@portfolio:~$</span> <span class="t-cmd" id="cmd3"></span><span class="t-cursor" id="cur3">█</span></p>
    <div id="output3" style="display:none">
      <div class="t-buttons">
        <a href="projects/" class="t-btn">[ Проекты ] <span class="t-arrow">◀</span></a>
        <a href="about/" class="t-btn">[ Обо мне ] <span class="t-arrow">◀</span></a>
      </div>
    </div>
  </div>
</div>

<section class="home-section cta" id="cta">
<h2>Есть задача?</h2>
<p>Опиши, что нужно автоматизировать, — отвечу в Telegram.</p>
<a href="https://t.me/imwaited" class="cta-btn" target="_blank" rel="noopener">[ Написать в Telegram ]</a>
</section>

<style>
#terminal {
  max-width: 760px;
  margin: 6rem auto 4.5rem;
  padding: 2rem;
  border: 1px solid #cc000044;
  background: #000;
  box-shadow: 0 0 40px #cc000022;
}

.t-line {
  margin: 0.4rem 0;
  font-family: 'Share Tech Mono', monospace;
  font-size: 1.1rem;
}

.t-prompt { color: #cc0000; }
.t-cmd { color: #ffffff; }

.t-cursor {
  color: #cc0000;
  animation: blink 1s step-end infinite;
}

.t-output {
  color: #aaaaaa;
  font-family: 'Share Tech Mono', monospace;
  font-size: 1rem;
  margin: 0.2rem 0 0.8rem 1rem;
}

.t-highlight {
  color: #ffffff;
  font-size: 1.15rem;
  text-shadow: 0 0 8px #ffffff22;
}

.t-buttons {
  display: flex;
  gap: 1.5rem;
  margin: 0.5rem 0 0.5rem 1rem;
}

.t-btn {
  font-family: 'Share Tech Mono', monospace;
  font-size: 1rem;
  color: #ff6666 !important;
  border: none !important;
  padding: 0.4rem 1.2rem;
  text-decoration: none !important;
  background: transparent;
  transition: color 0.2s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.t-btn:hover {
  color: #ffffff !important;
  border-color: #ff6666 !important;
  box-shadow: 0 0 16px #cc000088;
}

.t-arrow {
  color: #ff6666;
  font-size: 0.8rem;
}

@keyframes blink {
  50% { opacity: 0; }
}

.home-section {
  max-width: 760px;
  margin: 0 auto 4.5rem;
}

.cta {
  text-align: center;
  padding: 0.5rem 1.5rem 1rem;
  opacity: 0;
  visibility: hidden;
  transform: translateY(16px);
  transition: opacity 0.7s ease, transform 0.7s ease, visibility 0s linear 0.7s;
}

.cta.visible {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.cta h2 {
  font-size: 1.8rem !important;
  margin: 0 0 0.6rem !important;
}

.cta p {
  color: #aaaaaa;
  margin: 0 0 1.6rem;
}

.cta-btn {
  display: inline-block;
  font-family: 'Share Tech Mono', monospace;
  color: #ffffff !important;
  background: #cc0000;
  padding: 0.7rem 1.6rem;
  text-decoration: none !important;
  box-shadow: 0 0 16px #cc000066;
  transition: background 0.2s, box-shadow 0.2s;
}

.cta-btn:hover {
  background: #ee0000;
  box-shadow: 0 0 28px #ff000099;
  text-shadow: none !important;
}

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.reveal.visible {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .reveal { opacity: 1; transform: none; transition: none; }
}
@media (max-width: 600px) {
  #terminal {
    margin: 2rem 1rem;
    padding: 1rem;
  }

  .t-buttons {
    flex-direction: column;
    gap: 0.8rem;
  }

  .t-btn {
    font-size: 0.9rem;
    justify-content: center;
  }

  .t-line, .t-output, .t-highlight {
    font-size: 0.85rem !important;
    word-break: break-word;
  }


  .home-section { margin-bottom: 3rem; }
}
</style>

<script>
function typeText(elementId, text, speed, callback) {
  let i = 0;
  const el = document.getElementById(elementId);
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(interval);
      if (callback) callback();
    }
  }, speed);
}

function hideCursor(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

function showEl(id) {
  document.getElementById(id).style.display = 'block';
}

document.addEventListener('DOMContentLoaded', function() {
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  let arrowVisible = true;
  setInterval(() => {
    arrowVisible = !arrowVisible;
    document.querySelectorAll('.t-arrow').forEach(el => {
      el.style.opacity = arrowVisible ? '1' : '0';
    });
  }, 800);

  setTimeout(() => {
    typeText('cmd1', 'whoami', 80, () => {
      hideCursor('cur1');
      showEl('output1');
      setTimeout(() => {
        showEl('line2');
        typeText('cmd2', 'cat skills.txt', 80, () => {
          hideCursor('cur2');
          showEl('output2');
          setTimeout(() => {
            showEl('line3');
            typeText('cmd3', 'ls ./portfolio', 80, () => {
              hideCursor('cur3');
              showEl('output3');
              setTimeout(() => document.getElementById('cta').classList.add('visible'), 600);
            });
          }, 400);
        });
      }, 400);
    });
  }, 800);
});
</script>