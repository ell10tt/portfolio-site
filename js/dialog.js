import { projects } from './projects.js';

const dialog = document.querySelector('#project-dialog');
const image = dialog.querySelector('.slide');
const caption = dialog.querySelector('figcaption');
let projectId;
let currentSlide = 0;

function showSlide(index) {
    const screenshots = projects[projectId].screenshots;
    currentSlide = (index + screenshots.length) % screenshots.length;

    const filename = `${projectId}-${currentSlide}.png`;
    image.src = new URL(`../img/screenshots/${filename}`, import.meta.url).href;
    image.alt = screenshots[currentSlide];
    caption.textContent = `${currentSlide + 1} / ${screenshots.length} · ${image.alt}`;
}

document.querySelectorAll('[data-project]').forEach((button) => {
    button.addEventListener('click', () => {
        projectId = button.dataset.project;
        const project = projects[projectId];

        dialog.querySelector('#dialog-title').textContent = project.title;
        const description = dialog.querySelector('#dialog-description');
        description.replaceChildren();
        for (const text of project.description) {
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            description.append(paragraph);
        }
        dialog.querySelector('#demo-link').href = project.demo;
        dialog.querySelector('#repository-link').href = project.repository;
        showSlide(0);
        dialog.showModal();
    });
});

dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
dialog.querySelector('[data-prev]').addEventListener('click', () => showSlide(currentSlide - 1));
dialog.querySelector('[data-next]').addEventListener('click', () => showSlide(currentSlide + 1));

dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(currentSlide + (event.key === 'ArrowLeft' ? -1 : 1));
    }
});

dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
});
