export default class CollapsibleWidget {
  constructor(container) {
    this.container = container;
    this.button = container.querySelector('.collapse-btn');
    this.content = container.querySelector('.collapse-content');
    this.isExpanded = false;
    this.button.addEventListener('click', () => this.toggle());
  }

  toggle() {
    this.isExpanded = !this.isExpanded;
    if (this.isExpanded) {
      this.content.classList.add('show');
    } else {
      this.content.classList.remove('show');
    }
  }
}
