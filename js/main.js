/*
 * Минимальная логика модального окна (<dialog>).
 * КР №1 оценивается как HTML/CSS-проект — JS используется только
 * для открытия и закрытия модалки. Без JS кнопка-ссылка ведёт на order.html.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Открытие: элемент с атрибутом data-modal-open="id-модалки"
  document.querySelectorAll('[data-modal-open]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const modal = document.getElementById(trigger.dataset.modalOpen);
      if (modal && typeof modal.showModal === 'function') {
        event.preventDefault();
        modal.showModal();
      }
    });
  });

  document.querySelectorAll('dialog.modal').forEach((modal) => {
    // Закрытие: кнопки с атрибутом data-modal-close
    modal.querySelectorAll('[data-modal-close]').forEach((button) => {
      button.addEventListener('click', () => modal.close());
    });

    // Закрытие по клику на затемнённый фон (вне содержимого окна)
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.close();
      }
    });
    // Закрытие по Esc браузер выполняет сам
  });
});
