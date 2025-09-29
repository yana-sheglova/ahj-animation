import CollapsibleWidget from './js/CollapsibleWidget';
import FeedbackWidget from './js/FeedbackWidget';
import './css/style.css';

document.addEventListener('DOMContentLoaded', () => {
  const widgetContainer = document.querySelector('.collapse-widget');
  new CollapsibleWidget(widgetContainer);

  const container = document.getElementById('feedbackWidgetContainer');
  new FeedbackWidget(container);
});
