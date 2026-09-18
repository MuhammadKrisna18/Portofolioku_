import { timelineData } from './timeline-data.js';

export function renderTimeline() {
    const container = document.getElementById('timelineContainer');
    if (!container) return;

    let html = '';

    timelineData.forEach(item => {
        html += `
            <div class="timeline-item animate-on-scroll" role="listitem">
                <div class="timeline-dot" aria-hidden="true"></div>
                <div class="timeline-content">
                    <div class="timeline-text">
                        <h4>
                            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="timeline-title-link">
                                ${item.title}
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="external-link-icon"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                            </a>
                        </h4>
                        <p class="timeline-period"><time datetime="${item.period.start}">${item.period.start}</time> - <time datetime="${item.period.end}">${item.period.end}</time></p>
                        <p>${item.description}</p>
                    </div>
                    <div class="timeline-image">
                        <img src="${item.image.src}" alt="${item.image.alt}" loading="lazy">
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}
