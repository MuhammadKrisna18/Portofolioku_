import { projectsData } from './project-data.js';
import { initImageSliders } from './slider.js';

export function initProjectModals() {
    // Inject modal HTML to body if it doesn't exist
    if (!document.getElementById('projectModal')) {
        const modalHTML = `
            <div class="project-modal-overlay" id="projectModal" aria-hidden="true" role="dialog" aria-modal="true">
                <div class="project-modal-container">
                    <button type="button" class="project-modal-close" aria-label="Tutup jendela modal">&times;</button>
                    <div class="project-modal-header">
                        <div class="modal-header-top">
                            <span class="project-modal-type" id="modalProjectType"></span>
                            <span class="project-status" id="modalProjectStatus"></span>
                        </div>
                        <h2 class="project-modal-title" id="modalProjectTitle"></h2>
                        <div class="modal-header-actions" id="modalHeaderActions"></div>
                    </div>
                    <div class="project-modal-body" id="modalProjectContent">
                        <!-- Dynamic details injected here -->
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    const modal = document.getElementById('projectModal');
    const closeBtn = modal.querySelector('.project-modal-close');
    const modalType = document.getElementById('modalProjectType');
    const modalStatus = document.getElementById('modalProjectStatus');
    const modalTitle = document.getElementById('modalProjectTitle');
    const modalContent = document.getElementById('modalProjectContent');
    const modalActions = document.getElementById('modalHeaderActions');

    function openModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        // Set Header details
        modalTitle.textContent = data.title;
        modalType.textContent = data.type;

        // Status badge
        const isPublic = (data.status || '').toLowerCase().includes('publik') || (data.status || '').toLowerCase().includes('public');
        modalStatus.textContent = data.status;
        modalStatus.className = `project-status ${isPublic ? 'status-public' : 'status-private'}`;

        // Top Actions (Live Demo & GitHub)
        let actionsHtml = '';
        if (data.liveUrl) {
            actionsHtml += `
                <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-live-demo modal-btn-action" aria-label="Akses sistem ${data.title}">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    <span>Akses Sistem</span>
                </a>
            `;
        }
        if (data.githubUrl) {
            actionsHtml += `
                <a href="${data.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-github modal-btn-action" aria-label="Lihat kode ${data.title} di GitHub">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                    </svg>
                    <span>Lihat Kode</span>
                </a>
            `;
        }
        modalActions.innerHTML = actionsHtml;

        // Image slider HTML (if images exist)
        let imagesHtml = '';
        if (data.images && data.images.length > 0) {
            const slidesHtml = data.images.map((imgUrl, idx) => `
                <div class="slider-slide">
                    <img src="${imgUrl}" alt="Tampilan ${idx + 1} ${data.title}" loading="lazy">
                </div>
            `).join('');

            imagesHtml = `
                <div class="modal-section modal-gallery-section">
                    <div class="project-image aspect-${data.aspectRatio}">
                        <div class="project-image-bar">
                            <span></span><span></span><span></span>
                            <span class="bar-title">${projectId} — Tampilan Aplikasi</span>
                        </div>
                        <div class="slider-container">
                            <div class="slider-track">
                                ${slidesHtml}
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // Tech stack badges
        const badgesHtml = (data.badges || [])
            .map(b => `<span class="tech-badge">${b}</span>`)
            .join('');

        // Full Modal Body Content
        modalContent.innerHTML = `
            ${imagesHtml}

            <div class="modal-section modal-desc-section">
                <h4 class="modal-section-title">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="16" x2="12" y2="12"></line>
                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    Ringkasan Proyek
                </h4>
                <p class="modal-short-desc">${data.shortDescription}</p>
            </div>

            <div class="modal-section modal-tech-section">
                <h4 class="modal-section-title">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                    </svg>
                    Teknologi & Stack
                </h4>
                <div class="tech-stack modal-tech-stack">
                    ${badgesHtml}
                </div>
            </div>

            <div class="modal-section modal-highlights-section">
                <div class="modal-highlights-grid">
                    <div class="highlight-group">
                        <h4>Arsitektur & Teknologi</h4>
                        ${data.architectureHighlights}
                    </div>
                    <div class="highlight-group">
                        <h4>Fitur Utama</h4>
                        ${data.featureHighlights}
                    </div>
                </div>
            </div>

            <div class="modal-section modal-repo-section">
                <div class="repo-info">
                    <span>${data.repoInfo}</span>
                </div>
            </div>

            <div class="modal-section modal-content-section">
                ${data.content}
            </div>

            <div class="modal-footer-actions">
                ${actionsHtml}
                <button type="button" class="btn-modal-close-bottom">Tutup Detail</button>
            </div>
        `;

        // Initialize slider inside modal if images exist
        if (data.images && data.images.length > 0) {
            initImageSliders(modal);
        }

        // Open modal
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
        modalContent.scrollTop = 0; // Scroll to top of modal content
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        setTimeout(() => {
            modalContent.innerHTML = '';
            if (modalActions) {
                modalActions.innerHTML = '';
            }
        }, 300);
    }

    // Event Delegation: open modal when clicking any detail button
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-project-detail, .btn-view-case-study');
        if (btn) {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project-id');
            if (projectId) {
                openModal(projectId);
            }
        }
    });

    // Close button click
    closeBtn.addEventListener('click', closeModal);

    // Click outside or bottom close button
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.btn-modal-close-bottom')) {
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

