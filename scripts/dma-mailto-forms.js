(function () {
  function enforceViewport() {
    const target = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
    const meta = document.querySelector('meta[name="viewport"]');
    if (meta && meta.getAttribute('content') !== target) {
      meta.setAttribute('content', target);
    }
  }
  enforceViewport();
  if (document.head && typeof MutationObserver !== 'undefined') {
    new MutationObserver(enforceViewport).observe(document.head, {
      subtree: true,
      attributes: true,
      attributeFilter: ['content'],
    });
  }

  if (window.__dmaMailtoFormsInit) return;
  window.__dmaMailtoFormsInit = true;

  const TARGET_EMAIL = 'dmasagar99@gmail.com';
  const HONEYPOT_NAMES = new Set([
    'website', 'company', 'message', 'subject', 'title',
    'description', 'feedback', 'notes', 'details', 'remarks', 'comments',
  ]);

  function getInquiryContext(form) {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('book-a-tour')) return 'Campus Tour Booking';
    if (path.includes('admission')) return 'Admission Inquiry (2026-27)';
    if (path.includes('parent-resources')) return 'Newsletter / Parent Inquiry';
    if (path.includes('contact')) return 'Contact Our Team';
    const section = form.closest('div[data-framer-name], section');
    return (section && section.getAttribute('data-framer-name')) || 'Website Inquiry';
  }

  function showStatus(form, message, mailtoHref, isError) {
    let box = form.querySelector('.dma-form-status');
    if (!box) {
      box = document.createElement('div');
      box.className = 'dma-form-status';
      box.style.cssText = 'margin-top:12px;padding:12px 16px;border-radius:12px;font-family:Inter,sans-serif;font-size:14px;line-height:1.45;';
      form.appendChild(box);
    }
    if (isError) {
      box.style.background = '#FFF0F0';
      box.style.color = '#B00020';
      box.style.border = '1px solid #FFCDD2';
      box.textContent = message;
    } else {
      box.style.background = '#ECFDF3';
      box.style.color = '#065F46';
      box.style.border = '1px solid #A7F3D0';
      box.innerHTML = `${message} <a href="${mailtoHref}" style="color:#081646;font-weight:700;text-decoration:underline;margin-left:6px;">Open Mail App</a>`;
    }
  }

  document.addEventListener('submit', function (e) {
    const form = e.target;
    if (!form || form.tagName !== 'FORM') return;

    e.preventDefault();
    e.stopImmediatePropagation();

    const inputs = Array.from(form.querySelectorAll('input, textarea, select')).filter((el) => {
      if (el.type === 'submit' || el.type === 'button' || el.type === 'hidden') return false;
      if (el.getAttribute('aria-hidden') === 'true') return false;
      if (HONEYPOT_NAMES.has((el.name || '').toLowerCase())) return false;
      return true;
    });

    const entries = [];
    for (const input of inputs) {
      const val = (input.value || '').trim();
      const label = input.name || input.placeholder || 'Field';
      if (!val) {
        input.focus();
        showStatus(form, `Please fill in ${label} before sending.`, '', true);
        return;
      }
      entries.push(`${label}: ${val}`);
    }

    const context = getInquiryContext(form);
    const subject = `${context} - Deepak Memorial Academy, Sagar`;
    const bodyLines = [
      `Hello DMA Sagar Team,`,
      ``,
      `Inquiry Type: ${context}`,
      ...entries,
      ``,
      `Submitted from: ${window.location.href}`,
    ];
    const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    showStatus(form, `Redirecting to your email app (${TARGET_EMAIL}) — click Send to deliver your message.`, mailtoHref, false);
    window.location.href = mailtoHref;
  }, true);
})();
