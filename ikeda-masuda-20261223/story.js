const topButton = document.querySelector('#hero-entry');
const topApplication = document.querySelector('#top-application');
topButton.addEventListener('click', () => {
  topApplication.hidden = !topApplication.hidden;
  topButton.setAttribute('aria-expanded', String(!topApplication.hidden));
  if (!topApplication.hidden) topApplication.querySelector('input').focus();
});
for (const form of document.querySelectorAll('.signup-form')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.form-help').textContent = '入力形式を確認しました。申込先は準備中です。登録・送信は行っていません。';
  });
}
const dialog = document.querySelector('.lightbox');
for (const link of document.querySelectorAll('.proof-image')) {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const img = dialog.querySelector('img');
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    dialog.querySelector('figcaption').textContent = link.dataset.caption;
    dialog.showModal();
  });
}
dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
