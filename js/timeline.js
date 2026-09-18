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
                        <h4>${item.title}</h4>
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
