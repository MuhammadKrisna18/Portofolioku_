import { skillsData } from './skills-data.js';

export function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    let html = '';

    skillsData.forEach(category => {
        let skillsHtml = '';
        
        category.skills.forEach(skill => {
            skillsHtml += `
                <div class="skill-card" role="listitem">
                    <div class="skill-icon" aria-hidden="true">
                        ${skill.icon}
                    </div>
                    <div class="skill-info">
                        <h3>${skill.title}</h3>
                        <p class="skill-desc">${skill.desc}</p>
                    </div>
                </div>
            `;
        });

        html += `
            <div class="skills-category animate-on-scroll">
                <h3 class="category-title">${category.category}</h3>
                <div class="skills-grid" role="list">
                    ${skillsHtml}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}
