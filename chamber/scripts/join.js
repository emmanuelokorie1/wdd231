const timestampInput = document.querySelector('#timestamp');
if (timestampInput) {
  const now = new Date();
  timestampInput.value = now.toISOString();
}

const modalButtons = document.querySelectorAll('.btn-modal');
const closeButtons = document.querySelectorAll('.btn-close-modal');

modalButtons.forEach(button => {
  button.addEventListener('click', () => {
    const dialogId = button.getAttribute('data-dialog');
    const dialog = document.querySelector(`#${dialogId}`);
    if (dialog && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
  });
});

closeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const dialog = button.closest('dialog');
    if (dialog) {
      dialog.close();
    }
  });
});

const allDialogs = document.querySelectorAll('dialog');
allDialogs.forEach(dialog => {
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    const isInDialog = (
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width
    );
    if (!isInDialog) {
      dialog.close();
    }
  });
});

