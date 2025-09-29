export default class FeedbackWidget {
  constructor(container) {
    this.container = container;
    this.isFormVisible = false;
    this.init();
  }

  init() {
    this.createWidget();
    this.bindEvents();
  }

  createWidget() {
    this.widget = document.createElement('div');
    this.button = document.createElement('button');
    this.form = document.createElement('div');

    const formHeader = document.createElement('div');
    const title = document.createElement('h3');
    const closeButton = document.createElement('button');
    const textarea = document.createElement('textarea');
    const submitButton = document.createElement('button');

    this.button.classList.add('feedback-button');
    this.button.textContent = '?';
    this.button.title = 'Обратная связь';

    this.form.classList.add('feedback-form');

    formHeader.classList.add('feedback-form-header');
    title.textContent = 'Напишите нам';

    closeButton.classList.add('close-button');
    closeButton.innerHTML = '&times;';
    closeButton.title = 'Закрыть';

    formHeader.append(title, closeButton);

    textarea.setAttribute('placeholder', 'Ваше сообщение...');
    textarea.setAttribute('id', 'feedbackMessage');

    submitButton.classList.add('submit-button');
    submitButton.textContent = 'Отправить';

    this.form.append(formHeader, textarea, submitButton);

    this.widget.classList.add('feedback-widget');
    this.widget.append(this.form, this.button);

    this.container.append(this.widget);
  }

  bindEvents() {
    this.button.addEventListener('click', () => this.toggleForm());

    const submitButton = this.form.querySelector('.submit-button');
    submitButton.addEventListener('click', () => this.submitForm());

    const closeButton = this.form.querySelector('.close-button');
    closeButton.addEventListener('click', () => this.hideForm());

    document.addEventListener('click', (e) => {
      if (!this.widget.contains(e.target) && this.isFormVisible) {
        this.hideForm();
      }
    });
  }

  toggleForm() {
    if (this.isFormVisible) {
      this.hideForm();
    } else {
      this.showForm();
    }
  }

  showForm() {
    this.isFormVisible = true;
    this.form.classList.add('active');

    setTimeout(() => {
      this.button.style.opacity = '0';
      setTimeout(() => {
        this.button.classList.add('hidden');
      }, 100);
    }, 100);
  }

  hideForm() {
    this.isFormVisible = false;
    this.form.classList.remove('active');

    this.button.classList.remove('hidden');
    setTimeout(() => {
      this.button.style.opacity = '1';
    }, 100);
  }

  submitForm() {
    const message = this.form.querySelector('#feedbackMessage').value;

    if (!message.trim()) {
      alert('Пожалуйста, введите ваше сообщение');
      return;
    }

    console.log('Отправлено сообщение:', message);
    alert('Ваше сообщение отправлено');

    // Очистка формы и скрытие
    this.form.querySelector('#feedbackMessage').value = '';
    this.hideForm();
  }
}
