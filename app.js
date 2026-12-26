const copy = document.getElementById('copy');
const status = document.getElementById('copy-status');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.getElementById('ref-id').textContent.trim());
    status.textContent = 'คัดลอกรหัสแนะนำแล้ว';
    copy.textContent = 'คัดลอกแล้ว';
    setTimeout(() => { copy.textContent = 'คัดลอก'; status.textContent = ''; }, 2400);
  } catch {
    status.textContent = 'โปรดเลือกและคัดลอกรหัสด้วยตนเอง';
  }
});
