// ==========================================
// METRICS DASHBOARD COMPONENT
// ==========================================
// Real-time security metrics and status indicators

class MetricsDashboard {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.metrics = {
            attackProgress: 0,
            securityScore: 100,
            activeThreats: 0,
            compromisedResources: 0,
            defenseActions: 0,
            cloudTrailEvents: 0,
            guardDutyFindings: 0
        };

        this.init();
    }

    init() {
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="metrics-grid">
                <div class="metric-card metric-primary">
                    <div class="metric-icon">🎯</div>
                    <div class="metric-content">
                        <div class="metric-label">Attack Progress</div>
                        <div class="metric-value" id="metric-attack-progress">0%</div>
                        <div class="metric-bar">
                            <div class="metric-bar-fill metric-bar-red" id="bar-attack-progress" style="width: 0%"></div>
                        </div>
                    </div>
                </div>

                <div class="metric-card metric-success">
                    <div class="metric-icon">🛡️</div>
                    <div class="metric-content">
                        <div class="metric-label">Security Score</div>
                        <div class="metric-value" id="metric-security-score">100</div>
                        <div class="metric-bar">
                            <div class="metric-bar-fill metric-bar-green" id="bar-security-score" style="width: 100%"></div>
                        </div>
                    </div>
                </div>

                <div class="metric-card metric-danger">
                    <div class="metric-icon">⚠️</div>
                    <div class="metric-content">
                        <div class="metric-label">Active Threats</div>
                        <div class="metric-value" id="metric-active-threats">0</div>
                    </div>
                </div>

                <div class="metric-card metric-warning">
                    <div class="metric-icon">🔓</div>
                    <div class="metric-content">
                        <div class="metric-label">Compromised Resources</div>
                        <div class="metric-value" id="metric-compromised">0</div>
                    </div>
                </div>

                <div class="metric-card metric-info">
                    <div class="metric-icon">🔧</div>
                    <div class="metric-content">
                        <div class="metric-label">Defense Actions</div>
                        <div class="metric-value" id="metric-defense-actions">0</div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-icon">📊</div>
                    <div class="metric-content">
                        <div class="metric-label">CloudTrail Events</div>
                        <div class="metric-value" id="metric-cloudtrail">0</div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-icon">🔍</div>
                    <div class="metric-content">
                        <div class="metric-label">GuardDuty Findings</div>
                        <div class="metric-value" id="metric-guardduty">0</div>
                    </div>
                </div>

                <div class="metric-card metric-status">
                    <div class="metric-icon">💚</div>
                    <div class="metric-content">
                        <div class="metric-label">Environment Status</div>
                        <div class="metric-value" id="metric-status">SECURE</div>
                    </div>
                </div>
            </div>

            <div class="resource-status">
                <h3>Resource Status</h3>
                <div class="resource-grid" id="resource-grid"></div>
            </div>
        `;
    }

    update(state) {
        // Calculate metrics from state
        const totalResources = state.iam.totalUsers + state.s3.totalBuckets +
            state.ec2.totalInstances + state.lambda.totalFunctions;
        const compromisedTotal = state.iam.compromisedUsers + state.ec2.compromisedInstances +
            state.lambda.maliciousFunctions;

        this.metrics.compromisedResources = compromisedTotal;
        this.metrics.attackProgress = totalResources > 0 ? (compromisedTotal / totalResources) * 100 : 0;
        this.metrics.securityScore = Math.max(0, 100 - (compromisedTotal * 20));
        this.metrics.activeThreats = state.attacker.compromisedResources.length;
        this.metrics.cloudTrailEvents = state.cloudTrail.totalEvents;
        this.metrics.guardDutyFindings = state.guardDuty.totalFindings;

        // Update UI
        this.updateMetricValue('attack-progress', Math.round(this.metrics.attackProgress) + '%');
        this.updateMetricBar('attack-progress', this.metrics.attackProgress);

        this.updateMetricValue('security-score', Math.round(this.metrics.securityScore));
        this.updateMetricBar('security-score', this.metrics.securityScore);

        this.updateMetricValue('active-threats', this.metrics.activeThreats);
        this.updateMetricValue('compromised', this.metrics.compromisedResources);
        this.updateMetricValue('defense-actions', this.metrics.defenseActions);
        this.updateMetricValue('cloudtrail', this.metrics.cloudTrailEvents);
        this.updateMetricValue('guardduty', this.metrics.guardDutyFindings);

        // Update status
        const statusEl = document.getElementById('metric-status');
        if (this.metrics.securityScore >= 80) {
            statusEl.textContent = 'SECURE';
            statusEl.style.color = '#22c55e';
        } else if (this.metrics.securityScore >= 50) {
            statusEl.textContent = 'AT RISK';
            statusEl.style.color = '#f59e0b';
        } else {
            statusEl.textContent = 'COMPROMISED';
            statusEl.style.color = '#ef4444';
        }

        // Update resource grid
        this.updateResourceGrid(state);
    }

    updateMetricValue(id, value) {
        const el = document.getElementById(`metric-${id}`);
        if (el) {
            el.textContent = value;
            el.classList.add('metric-pulse');
            setTimeout(() => el.classList.remove('metric-pulse'), 300);
        }
    }

    updateMetricBar(id, percentage) {
        const el = document.getElementById(`bar-${id}`);
        if (el) {
            el.style.width = percentage + '%';
        }
    }

    updateResourceGrid(state) {
        const grid = document.getElementById('resource-grid');
        if (!grid) return;

        const resources = [
            {
                name: 'IAM Users',
                total: state.iam.totalUsers,
                compromised: state.iam.compromisedUsers,
                icon: '👤'
            },
            {
                name: 'S3 Buckets',
                total: state.s3.totalBuckets,
                compromised: state.s3.publicBuckets,
                icon: '🗄️'
            },
            {
                name: 'EC2 Instances',
                total: state.ec2.totalInstances,
                compromised: state.ec2.compromisedInstances,
                icon: '💻'
            },
            {
                name: 'Lambda Functions',
                total: state.lambda.totalFunctions,
                compromised: state.lambda.maliciousFunctions,
                icon: 'λ'
            }
        ];

        grid.innerHTML = resources.map(r => {
            const status = r.compromised > 0 ? 'vulnerable' : 'secure';
            const statusColor = r.compromised > 0 ? '#ef4444' : '#22c55e';

            return `
                <div class="resource-item resource-${status}">
                    <div class="resource-icon">${r.icon}</div>
                    <div class="resource-info">
                        <div class="resource-name">${r.name}</div>
                        <div class="resource-stats">
                            <span style="color: ${statusColor}">${r.compromised}</span> / ${r.total}
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    incrementDefenseActions() {
        this.metrics.defenseActions++;
        this.updateMetricValue('defense-actions', this.metrics.defenseActions);
    }

    reset() {
        this.metrics = {
            attackProgress: 0,
            securityScore: 100,
            activeThreats: 0,
            compromisedResources: 0,
            defenseActions: 0,
            cloudTrailEvents: 0,
            guardDutyFindings: 0
        };
        this.render();
    }
}
