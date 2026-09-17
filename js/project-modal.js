import { projectsData } from './project-data.js';

export function initProjectModals() {
    // Inject modal HTML to body if it doesn't exist
    if (!document.getElementById('projectModal')) {
        const modalHTML = `
            <div class="project-modal-overlay" id="projectModal" aria-hidden="true" role="dialog" aria-modal="true">
                <div class="project-modal-container">
                    <button class="project-modal-close" aria-label="Close modal">&times;</button>
                    <div class="project-modal-header">
                        <span class="project-modal-type" id="modalProjectType"></span>
                        <h2 class="project-modal-title" id="modalProjectTitle"></h2>
                    </div>
                    <div class="project-modal-body" id="modalProjectContent">
                        <!-- Content injected here -->
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    const modal = document.getElementById('projectModal');
    const closeBtn = modal.querySelector('.project-modal-close');
    const modalType = document.getElementById('modalProjectType');
    const modalTitle = document.getElementById('modalProjectTitle');
    const modalContent = document.getElementById('modalProjectContent');
    const buttons = document.querySelectorAll('.btn-view-case-study');

    function openModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        modalTitle.textContent = data.title;
        modalType.textContent = data.type;
        modalContent.innerHTML = data.content;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            modalContent.innerHTML = '';
        }, 300); // Wait for transition
    }

    // Attach events to all "View Case Study" buttons
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project-id');
            openModal(projectId);
        });
    });

    // Close button click
    closeBtn.addEventListener('click', closeModal);

    // Click outside to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}
