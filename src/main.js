import { sections } from './data.js';
import { audioLabel, hasSpeech, speakText } from './audio.js';

const nodesRoot = document.querySelector('.map__nodes');
const titleEl = document.getElementById('lesson-title');
const descriptionEl = document.getElementById('lesson-description');
const cardsRoot = document.getElementById('lesson-cards');
const cardTemplate = document.getElementById('card-template');
const speakAllButton = document.getElementById('speak-all');

let activeSection = sections[0];

function renderNodes() {
  sections.forEach((section) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-node';
    button.style.left = `${section.x}%`;
    button.style.top = `${section.y}%`;
    button.style.setProperty('--node-color', section.color);
    button.dataset.section = section.id;
    button.innerHTML = `
      <span class="map-node__emoji">${section.emoji}</span>
      <span class="map-node__title">${section.title}</span>
      <span class="map-node__hindi">${section.hindi}</span>
    `;

    button.addEventListener('click', () => {
      activeSection = section;
      renderLesson();
      syncActiveNode();
    });

    nodesRoot.appendChild(button);
  });
}

function syncActiveNode() {
  document.querySelectorAll('.map-node').forEach((node) => {
    node.classList.toggle('is-active', node.dataset.section === activeSection.id);
  });
}

function renderLesson() {
  titleEl.textContent = `${activeSection.title} · ${activeSection.hindi}`;
  descriptionEl.textContent = `${activeSection.description} ${audioLabel(hasSpeech)}`;
  cardsRoot.innerHTML = '';

  activeSection.items.forEach((item) => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    card.querySelector('.lesson-card__badge').textContent = item.badge;
    card.querySelector('.lesson-card__title').textContent = item.title;
    card.querySelector('.lesson-card__subtitle').textContent = item.subtitle;
    card.querySelector('.lesson-card__speak').addEventListener('click', () => {
      speakText([activeSection.hindi, item.subtitle, item.title]);
    });
    cardsRoot.appendChild(card);
  });
}

speakAllButton.addEventListener('click', () => {
  speakText([
    activeSection.title,
    ...activeSection.items.map((item) => item.subtitle),
  ]);
});

renderNodes();
renderLesson();
syncActiveNode();
