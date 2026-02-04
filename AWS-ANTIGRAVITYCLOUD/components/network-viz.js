// ==========================================
// NETWORK VISUALIZATION COMPONENT
// ==========================================
// Canvas-based AWS network topology with attack visualization

class NetworkVisualization {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.nodes = [];
        this.connections = [];
        this.attackPaths = [];
        this.animationFrame = null;

        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.initializeTopology();
        this.animate();
    }

    resize() {
        const container = this.canvas.parentElement;
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
    }

    initializeTopology() {
        const w = this.canvas.width;
        const h = this.canvas.height;

        // Define AWS service nodes
        this.nodes = [
            // Internet
            { id: 'internet', x: w * 0.5, y: 50, type: 'internet', label: 'Internet', status: 'normal' },

            // VPC
            { id: 'vpc', x: w * 0.5, y: h * 0.25, type: 'vpc', label: 'VPC', status: 'normal' },

            // IAM
            { id: 'iam', x: w * 0.2, y: h * 0.4, type: 'iam', label: 'IAM Users', status: 'normal' },

            // S3 Buckets
            { id: 's3-public', x: w * 0.35, y: h * 0.55, type: 's3', label: 'Public Assets', status: 'normal' },
            { id: 's3-backups', x: w * 0.5, y: h * 0.55, type: 's3', label: 'Backups', status: 'vulnerable' },
            { id: 's3-internal', x: w * 0.65, y: h * 0.55, type: 's3', label: 'Internal Docs', status: 'secure' },

            // EC2 Instances
            { id: 'ec2-web', x: w * 0.35, y: h * 0.75, type: 'ec2', label: 'Web Server', status: 'vulnerable' },
            { id: 'ec2-db', x: w * 0.5, y: h * 0.75, type: 'ec2', label: 'Database', status: 'normal' },

            // Lambda
            { id: 'lambda', x: w * 0.65, y: h * 0.75, type: 'lambda', label: 'Lambda', status: 'normal' },

            // CloudTrail & GuardDuty
            { id: 'cloudtrail', x: w * 0.8, y: h * 0.4, type: 'monitoring', label: 'CloudTrail', status: 'active' },
            { id: 'guardduty', x: w * 0.8, y: h * 0.6, type: 'monitoring', label: 'GuardDuty', status: 'active' }
        ];

        // Define connections
        this.connections = [
            { from: 'internet', to: 'vpc', type: 'network' },
            { from: 'vpc', to: 'iam', type: 'network' },
            { from: 'vpc', to: 's3-public', type: 'network' },
            { from: 'vpc', to: 's3-backups', type: 'network' },
            { from: 'vpc', to: 's3-internal', type: 'network' },
            { from: 'vpc', to: 'ec2-web', type: 'network' },
            { from: 'vpc', to: 'ec2-db', type: 'network' },
            { from: 'vpc', to: 'lambda', type: 'network' },
            { from: 'ec2-web', to: 'ec2-db', type: 'network' },
            { from: 'lambda', to: 's3-backups', type: 'network' }
        ];
    }

    getNode(id) {
        return this.nodes.find(n => n.id === id);
    }

    updateNodeStatus(id, status) {
        const node = this.getNode(id);
        if (node) {
            node.status = status;
        }
    }

    addAttackPath(fromId, toId, label = '') {
        this.attackPaths.push({
            from: fromId,
            to: toId,
            label,
            progress: 0,
            timestamp: Date.now()
        });
    }

    clearAttackPaths() {
        this.attackPaths = [];
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw connections
        this.connections.forEach(conn => this.drawConnection(conn));

        // Draw attack paths
        this.attackPaths.forEach(path => this.drawAttackPath(path));

        // Draw nodes
        this.nodes.forEach(node => this.drawNode(node));

        // Update attack path animations
        this.attackPaths = this.attackPaths.filter(path => {
            path.progress += 0.02;
            return path.progress < 1;
        });

        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    drawConnection(conn) {
        const from = this.getNode(conn.from);
        const to = this.getNode(conn.to);

        if (!from || !to) return;

        this.ctx.beginPath();
        this.ctx.moveTo(from.x, from.y);
        this.ctx.lineTo(to.x, to.y);
        this.ctx.strokeStyle = 'rgba(100, 116, 139, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }

    drawAttackPath(path) {
        const from = this.getNode(path.from);
        const to = this.getNode(path.to);

        if (!from || !to) return;

        const x = from.x + (to.x - from.x) * path.progress;
        const y = from.y + (to.y - from.y) * path.progress;

        // Draw attack line
        this.ctx.beginPath();
        this.ctx.moveTo(from.x, from.y);
        this.ctx.lineTo(x, y);
        this.ctx.strokeStyle = '#ef4444';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        // Draw moving particle
        this.ctx.beginPath();
        this.ctx.arc(x, y, 4, 0, Math.PI * 2);
        this.ctx.fillStyle = '#ef4444';
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = '#ef4444';
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
    }

    drawNode(node) {
        const colors = {
            normal: '#64748b',
            vulnerable: '#f59e0b',
            compromised: '#ef4444',
            secure: '#22c55e',
            active: '#3b82f6'
        };

        const icons = {
            internet: '🌐',
            vpc: '🏢',
            iam: '👤',
            s3: '🗄️',
            ec2: '💻',
            lambda: 'λ',
            monitoring: '👁️'
        };

        const color = colors[node.status] || colors.normal;

        // Draw node circle
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, 25, 0, Math.PI * 2);
        this.ctx.fillStyle = color + '33';
        this.ctx.fill();
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        // Draw icon
        this.ctx.font = '20px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillText(icons[node.type] || '?', node.x, node.y);

        // Draw label
        this.ctx.font = '12px "Courier New"';
        this.ctx.fillStyle = '#e5e7eb';
        this.ctx.fillText(node.label, node.x, node.y + 40);

        // Draw status indicator
        if (node.status === 'compromised') {
            this.ctx.beginPath();
            this.ctx.arc(node.x + 18, node.y - 18, 5, 0, Math.PI * 2);
            this.ctx.fillStyle = '#ef4444';
            this.ctx.fill();
        }
    }

    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}
