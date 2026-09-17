import { projectsData } from './project-data.js';

export function renderProjects() {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;

    let html = '';

    for (const [projectId, project] of Object.entries(projectsData)) {
        
        // Generate Tech Stack Badges
        const badgesHtml = project.badges.map(badge => `<span class="tech-badge">${badge}</span>`).join('');
        
        // Generate Slider Images
        let sliderHtml = '';
        if (project.images && project.images.length > 0) {
            sliderHtml = project.images.map((imgUrl, idx) => `
                <div class="slider-slide">
                    <img src="${imgUrl}" alt="Tampilan ${idx + 1} ${project.title}" loading="lazy">
                </div>
            `).join('');
        } else {
            // Placeholder if no images
            sliderHtml = `
                <div class="slider-slide">
                    <div class="project-image-placeholder">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                        <p>Tambahkan screenshot di sini</p>
                    </div>
                </div>
            `;
        }

        // Generate Github Button conditionally
        const githubBtnHtml = project.githubUrl ? `
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-github" aria-label="View ${project.title} on GitHub">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                Lihat Kode
            </a>
        ` : '';

        // Build entire card
        html += `
            <article class="project-card animate-on-scroll">
                <div class="project-header">
                    <span class="project-type">${project.type}</span>
                    <span class="project-status">${project.status}</span>
                    <h3>${project.title}</h3>
                </div>
                
                <div class="tech-stack">
                    ${badgesHtml}
                </div>

                <div class="project-image aspect-${project.aspectRatio}">
                    <div class="project-image-bar">
                        <span></span><span></span><span></span>
                        <span class="bar-title">${projectId} — Tampilan Aplikasi</span>
                    </div>
                    <div class="slider-container">
                        <div class="slider-track">
                            ${sliderHtml}
                        </div>
                    </div>
                </div>

                <div class="project-description">
                    ${project.shortDescription}
                </div>

                <div class="project-highlights">
                    <div class="highlight-group">
                        <h4>Arsitektur & Teknologi</h4>
                        ${project.architectureHighlights}
                    </div>
                    <div class="highlight-group">
                        <h4>Fitur Utama</h4>
                        ${project.featureHighlights}
                    </div>
                </div>

                <div class="project-footer">
                    <div class="repo-info">
                        <span>${project.repoInfo}</span>
                    </div>
                    <div class="buttons-group">
                        <a href="#" class="btn-view-case-study" data-project-id="${projectId}">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                            Lihat Studi Kasus
                        </a>
                        ${githubBtnHtml}
                    </div>
                </div>
            </article>
        `;
    }

    grid.innerHTML = html;
}
