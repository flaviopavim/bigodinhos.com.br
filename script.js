const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const copyBtn = document.getElementById('copy-pix');
copyBtn.addEventListener('click', async () => {
  const key = document.getElementById('pix-key').textContent.trim();
  try {
    await navigator.clipboard.writeText(key);
    copyBtn.textContent = 'Chave copiada!';
  } catch (e) {
    copyBtn.textContent = 'Copie manualmente';
  }
  setTimeout(() => (copyBtn.textContent = 'Copiar chave'), 2200);
});
