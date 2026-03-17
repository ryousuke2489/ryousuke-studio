/* =========================================
   Ryousuke Studio - Main JavaScript
   ========================================= */

'use strict';

// -------- ヘッダースクロール --------
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

// -------- ハンバーガーメニュー --------
const navToggle = document.getElementById('nav-toggle');
const navMenu   = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navMenu.classList.toggle('open');
  document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
});

// メニュークリックで閉じる
navMenu.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// -------- スクロールアニメーション（Intersection Observer）--------
const revealElements = document.querySelectorAll(
  '.about__grid, .service-card, .work-card, .contact__form, .contact__lead, .hero__badge'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

revealElements.forEach(el => observer.observe(el));

// -------- カード個別ディレイ --------
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});

document.querySelectorAll('.work-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

// -------- コンタクトフォーム --------
const contactForm = document.getElementById('contact-form');
const submitBtn   = document.getElementById('form-submit');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = document.getElementById('form-name').value.trim();
  const email   = document.getElementById('form-email').value.trim();
  const message = document.getElementById('form-message').value.trim();

  if (!name || !email || !message) {
    showToast('⚠️ お名前・メール・メッセージは必須項目です', 'error');
    return;
  }

  if (!isValidEmail(email)) {
    showToast('⚠️ 正しいメールアドレスを入力してください', 'error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = '送信中...';

  // 送信シミュレーション（実際はAPIと接続）
  await new Promise(resolve => setTimeout(resolve, 1500));

  showToast('✅ メッセージを送信しました！2営業日以内にご返信します。', 'success');
  contactForm.reset();
  submitBtn.disabled = false;
  submitBtn.textContent = '送信する';
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// -------- トースト通知 --------
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;

  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '2rem',
    right: '2rem',
    padding: '1rem 1.5rem',
    borderRadius: '12px',
    fontSize: '0.9rem',
    fontWeight: '500',
    color: '#fff',
    background: type === 'success'
      ? 'linear-gradient(135deg, #6c63ff, #a78bfa)'
      : 'linear-gradient(135deg, #ef4444, #f97316)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    zIndex: '9999',
    transform: 'translateY(20px)',
    opacity: '0',
    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
    maxWidth: '380px',
  });

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// -------- アクティブナビ --------
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { threshold: 0.5 }
);

sections.forEach(section => navObserver.observe(section));

// -------- スムーズスクロール（iOS対応）--------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('%c[RS] Ryousuke Studio - Loaded ✦', 'color:#6c63ff; font-weight:bold; font-size:14px;');
