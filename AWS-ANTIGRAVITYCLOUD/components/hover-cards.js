/**
 * Dynamic Hover Cards Component
 * Creates beautiful cards with animated reveal on hover
 */

class HoverCards {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.cards = [];
        this.init();
    }

    init() {
        if (!this.container) {
            console.warn(`HoverCards: Container "${this.containerId}" not found`);
            return;
        }
        this.createCards();
    }

    createCards() {
        // Create default set of cards for the AWS security simulator
        const defaultCards = [
            {
                icon: '🔓',
                title: 'Privilege Escalation',
                subtitle: 'Exploit vector detected',
                variant: 'danger',
                glitch: true,
                details: [
                    { label: 'Severity', value: 'CRITICAL' },
                    { label: 'Attempts', value: '47' },
                    { label: 'Success Rate', value: '23%' }
                ],
                tags: ['IAM', 'Admin', 'Root']
            },
            {
                icon: '🌐',
                title: 'Network Pivot',
                subtitle: 'Lateral movement path',
                variant: 'warning',
                details: [
                    { label: 'Nodes', value: '12' },
                    { label: 'Hops', value: '3' },
                    { label: 'Exposure', value: 'High' }
                ],
                tags: ['VPC', 'Subnet', 'NAT']
            },
            {
                icon: '📦',
                title: 'S3 Bucket Exposure',
                subtitle: 'Data exfiltration risk',
                variant: 'danger',
                details: [
                    { label: 'Files', value: '1,247' },
                    { label: 'Public', value: '89' },
                    { label: 'Sensitive', value: '12' }
                ],
                tags: ['S3', 'Public', 'Data']
            },
            {
                icon: '🔑',
                title: 'Credential Harvesting',
                subtitle: 'Key extraction in progress',
                variant: 'danger',
                glitch: true,
                details: [
                    { label: 'Keys Found', value: '8' },
                    { label: 'Session IDs', value: '24' },
                    { label: 'Tokens', value: '5' }
                ],
                tags: ['AccessKey', 'Secret', 'Session']
            },
            {
                icon: '🛡️',
                title: 'Defense Mechanism',
                subtitle: 'Active countermeasures',
                variant: 'success',
                details: [
                    { label: 'Blocked', value: '156' },
                    { label: 'Alerts', value: '32' },
                    { label: 'Auto-Remediation', value: 'Active' }
                ],
                tags: ['WAF', 'GuardDuty', 'Config']
            },
            {
                icon: '📊',
                title: 'Security Posture',
                subtitle: 'Current compliance status',
                variant: 'primary',
                details: [
                    { label: 'Score', value: '74/100' },
                    { label: 'Findings', value: '23' },
                    { label: 'Critical', value: '3' }
                ],
                tags: ['Compliance', 'Audit', 'Score']
            },
            {
                icon: '🐳',
                title: 'Container Escape',
                subtitle: 'Container breakout attempt',
                variant: 'danger',
                glitch: true,
                details: [
                    { label: 'Containers', value: '8' },
                    { label: 'Escaped', value: '2' },
                    { label: 'Host Access', value: 'Granted' }
                ],
                tags: ['ECS', 'EKS', 'Docker']
            },
            {
                icon: '☁️',
                title: 'Cloud Trail Logs',
                subtitle: 'Audit trail analysis',
                variant: 'primary',
                details: [
                    { label: 'Events', value: '12.4K' },
                    { label: 'Anomalies', value: '7' },
                    { label: 'User Actions', value: '89' }
                ],
                tags: ['CloudTrail', 'Audit', 'Logs']
            },
            {
                icon: '🔥',
                title: 'Lambda Backdoor',
                subtitle: 'Malicious function deployed',
                variant: 'danger',
                details: [
                    { label: 'Functions', value: '3' },
                    { label: 'Invocation', value: '1.2K' },
                    { label: 'Payload', value: 'Detected' }
                ],
                tags: ['Lambda', 'Serverless', 'Malware']
            }
        ];

        this.createCardsArray(defaultCards);
    }

    createCardsArray(cardsData) {
        if (!this.container) return;

        this.container.innerHTML = '';
        this.cards = [];

        cardsData.forEach((cardData, index) => {
            const card = this.createCard(cardData, index);
            this.container.appendChild(card.element);
            this.cards.push(card);
        });
    }

    createCard(data, index) {
        const card = document.createElement('div');
        card.className = `hover-card hover-card-${data.variant || 'primary'}`;
        if (data.glitch) card.classList.add('hover-card-glitch');
        if (data.animated) card.classList.add('hover-card-animated');

        const detailsHTML = data.details ? data.details.map(detail => `
            <div class="hover-card-stat">
                <span class="hover-card-stat-label">${detail.label}</span>
                <span class="hover-card-stat-value">${detail.value}</span>
            </div>
        `).join('') : '';

        const tagsHTML = data.tags ? `
            <div class="hover-card-tags">
                ${data.tags.map(tag => `<span class="hover-card-tag">${tag}</span>`).join('')}
            </div>
        ` : '';

        card.innerHTML = `
            <div class="hover-card-icon">${data.icon}</div>
            <div class="hover-card-title">${data.title}</div>
            <div class="hover-card-subtitle">${data.subtitle}</div>
            <div class="hover-card-content">
                <div class="hover-card-details">
                    ${detailsHTML}
                    ${tagsHTML}
                </div>
            </div>
        `;

        // Add staggered animation delay
        card.style.animationDelay = `${index * 0.1}s`;

        return {
            element: card,
            data: data
        };
    }

    addCard(cardData) {
        const card = this.createCard(cardData, this.cards.length);
        this.container.appendChild(card.element);
        this.cards.push(card);
        return card;
    }

    removeCard(index) {
        if (this.cards[index]) {
            this.cards[index].element.remove();
            this.cards.splice(index, 1);
        }
    }

    updateCard(index, newData) {
        if (this.cards[index]) {
            const oldCard = this.cards[index];
            const newCard = this.createCard(newData, index);
            oldCard.element.replaceWith(newCard.element);
            this.cards[index] = newCard;
        }
    }

    setCards(cardsData) {
        this.createCardsArray(cardsData);
    }

    // Dynamic card update with animation
    updateStat(cardIndex, statLabel, newValue) {
        const card = this.cards[cardIndex];
        if (card) {
            const statElement = card.element.querySelector(`.hover-card-stat:has(.hover-card-stat-label:contains(${statLabel})) .hover-card-stat-value`);
            if (statElement) {
                statElement.textContent = newValue;
                statElement.style.animation = 'none';
                statElement.offsetHeight; // Trigger reflow
                statElement.style.animation = 'metricPulse 0.3s ease';
            }
        }
    }
}

// Export for use in other modules
window.HoverCards = HoverCards;
