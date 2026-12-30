(() => {
  'use strict';
  // Configure ONLY verified hosted checkout URLs. Each fixed amount requires
  // its matching provider-generated payment link. A custom checkout must let
  // the contributor enter the amount on the provider's page.
  // Add only exact verified payment-provider origins after recipient verification.
  // An empty allowlist intentionally keeps all checkout navigation disabled.
  const ALLOWED_CHECKOUT_ORIGINS = Object.freeze([]);
  const CHECKOUT = Object.freeze({
    '100': '',
    '250': '',
    '500': '',
    '1000': '',
    '2500': '',
    custom: ''
  });
  const $ = id => document.getElementById(id);
  const form = $('donateForm');
  const amount = $('customAmount');
  const wrap = $('customWrap');
  const button = $('checkoutBtn');
  const status = $('paymentStatus');
  const format = new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:0});

  function checkoutUrl(key) {
    try {
      const url = new URL(CHECKOUT[key]);
      if (url.protocol === 'https:' && !url.username && !url.password && ALLOWED_CHECKOUT_ORIGINS.includes(url.origin)) return url.href;
    } catch {}
    return null;
  }
  function selection() {
    const key = form.querySelector('input[name="preset"]:checked')?.value;
    if (!Object.hasOwn(CHECKOUT, key)) return {key:null,value:0,valid:false};
    const raw = key === 'custom' ? amount.value : key;
    const value = Number(raw);
    // Reject fractional or exponential input before number rounding can hide it.
    const whole = /^\+?\d+(?:\.0+)?$/.test(raw);
    return { key, value, valid: whole && Number.isSafeInteger(value) && value > 0 };
  }
  function refresh() {
    const {key, value, valid} = selection();
    const custom = key === 'custom';
    wrap.hidden = !custom;
    amount.disabled = !custom;
    amount.required = custom;
    const invalidInput = custom && !valid && (amount.value !== '' || amount.validity.badInput);
    const error = $('amountError');
    amount.setAttribute('aria-invalid', String(invalidInput));
    error.hidden = !invalidInput;
    error.textContent = invalidInput ? 'Enter a positive whole-rupee amount within the supported range.' : '';
    $('amountText').textContent = valid ? format.format(value) : '—';
    const link = checkoutUrl(key);
    const embedded = window.self !== window.top;
    button.disabled = embedded || !valid || !link;
    if (embedded) {
      button.textContent = 'Open snarOS directly';
      status.textContent = 'For your protection, checkout is unavailable inside an embedded frame. Open the official snarOS website directly.';
    } else if (!link) {
      const enabled = Object.keys(CHECKOUT).some(checkoutUrl);
      button.textContent = enabled ? 'Amount unavailable' : 'Payments not enabled';
      status.textContent = enabled ? 'This amount does not have a configured payment link. Select a different amount.' : 'Donations are not open yet. No payment is collected.';
    } else if (!valid) {
      button.textContent = 'Enter a valid amount';
      status.textContent = 'Enter a positive whole-rupee amount.';
    } else {
      button.textContent = custom ? 'Continue to payment provider' : 'Continue to payment';
      status.textContent = custom ? 'Enter the selected amount again on the provider’s checkout page before confirming.' : 'Confirm the amount and recipient on the payment provider’s checkout page.';
    }
  }
  form.addEventListener('change', refresh);
  amount.addEventListener('input', refresh);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const {key, valid} = selection();
    const link = checkoutUrl(key);
    if (window.self === window.top && valid && link) window.location.assign(link);
  });
  if (Object.keys(CHECKOUT).some(checkoutUrl)) {
    $('paymentFaq').textContent = 'Available checkout options open a hosted payment provider. Always review the amount and recipient before paying. snarOS does not ask for your card or banking credentials on this page.';
  }
  refresh();

  const root = document.documentElement;
  function setTheme(theme) {
    root.classList.toggle('light', theme === 'light');
    $('themeBtn').textContent = theme === 'light' ? '☀' : '☾';
    try { localStorage.setItem('snaros-theme', theme); } catch {}
  }
  try { setTheme(localStorage.getItem('snaros-theme') || 'dark'); } catch { setTheme('dark'); }
  $('themeBtn').addEventListener('click', () => setTheme(root.classList.contains('light') ? 'dark' : 'light'));
  const menu = $('mobileNav');
  const trigger = $('menuBtn');
  function closeMenu() { menu.hidden = true; trigger.setAttribute('aria-expanded','false'); }
  trigger.addEventListener('click', () => {
    menu.hidden = !menu.hidden;
    trigger.setAttribute('aria-expanded', String(!menu.hidden));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {if (event.key === 'Escape' && !menu.hidden) { closeMenu(); trigger.focus(); }});
  $('year').textContent = new Date().getFullYear();
})();
