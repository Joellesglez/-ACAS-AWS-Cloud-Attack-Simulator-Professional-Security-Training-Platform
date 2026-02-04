// ==========================================
// TUTORIAL SYSTEM
// ==========================================
// Interactive tutorial for new users

class TutorialSystem {
    constructor() {
        this.currentStep = 0;
        this.isActive = false;
        this.overlay = null;
        this.steps = [
            {
                title: '👋 Bienvenido a ACAS',
                message: 'AWS Cloud Attack Simulator es una plataforma de entrenamiento en ciberseguridad. Aprenderás técnicas reales de ataque y defensa en entornos AWS.',
                target: null,
                position: 'center'
            },
            {
                title: '🔴 Terminal Red Team',
                message: 'Este es el terminal del equipo rojo (atacantes). Aquí ejecutarás comandos para explotar vulnerabilidades. Escribe "help" para ver los comandos disponibles.',
                target: '#attacker-terminal',
                position: 'right'
            },
            {
                title: '🔵 Terminal Blue Team',
                message: 'Este es el terminal del equipo azul (defensores). Aquí implementarás controles de seguridad para detener ataques. Escribe "help" para ver los comandos disponibles.',
                target: '#defender-terminal',
                position: 'left'
            },
            {
                title: '🌐 Visualización de Red',
                message: 'Esta visualización muestra la topología de tu entorno AWS. Los nodos cambiarán de color según su estado: verde (seguro), amarillo (vulnerable), rojo (comprometido).',
                target: '#network-canvas',
                position: 'right'
            },
            {
                title: '📊 Métricas de Seguridad',
                message: 'El dashboard muestra métricas en tiempo real: progreso del ataque, puntuación de seguridad, amenazas activas y recursos comprometidos.',
                target: '#metrics-dashboard',
                position: 'left'
            },
            {
                title: '📋 Timeline de Eventos',
                message: 'Aquí verás un registro cronológico de todos los eventos de seguridad: ataques, defensas y alertas.',
                target: '#event-log',
                position: 'top'
            },
            {
                title: '🎯 Escenarios',
                message: 'Haz click en "Load Scenario" para cargar un escenario de ataque predefinido. Esto te guiará a través de una cadena de ataque realista.',
                target: '#btn-scenario',
                position: 'bottom'
            },
            {
                title: '✅ ¡Listo para empezar!',
                message: 'Ahora estás listo para comenzar. Intenta ejecutar "scan-git" en el terminal Red Team para iniciar tu primer ataque. ¡Buena suerte!',
                target: null,
                position: 'center'
            }
        ];
    }

    start() {
        this.isActive = true;
        this.currentStep = 0;
        this.showStep();
    }

    showStep() {
        if (this.currentStep >= this.steps.length) {
            this.complete();
            return;
        }

        const step = this.steps[this.currentStep];

        // Remove existing overlay
        if (this.overlay) {
            this.overlay.remove();
        }

        // Create overlay
        this.overlay = document.createElement('div');
        this.overlay.className = 'tutorial-overlay';
        this.overlay.innerHTML = `
            <div class="tutorial-backdrop"></div>
            <div class="tutorial-spotlight" id="tutorial-spotlight"></div>
            <div class="tutorial-card" id="tutorial-card">
                <div class="tutorial-header">
                    <h3>${step.title}</h3>
                    <button class="tutorial-close" id="tutorial-close">✕</button>
                </div>
                <div class="tutorial-body">
                    <p>${step.message}</p>
                </div>
                <div class="tutorial-footer">
                    <span class="tutorial-progress">${this.currentStep + 1} / ${this.steps.length}</span>
                    <div class="tutorial-buttons">
                        ${this.currentStep > 0 ? '<button class="btn btn-secondary" id="tutorial-prev">← Anterior</button>' : ''}
                        <button class="btn btn-primary" id="tutorial-next">
                            ${this.currentStep < this.steps.length - 1 ? 'Siguiente →' : '¡Comenzar!'}
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(this.overlay);

        // Position spotlight and card
        if (step.target) {
            const targetEl = document.querySelector(step.target);
            if (targetEl) {
                const rect = targetEl.getBoundingClientRect();
                const spotlight = document.getElementById('tutorial-spotlight');

                spotlight.style.left = rect.left - 10 + 'px';
                spotlight.style.top = rect.top - 10 + 'px';
                spotlight.style.width = rect.width + 20 + 'px';
                spotlight.style.height = rect.height + 20 + 'px';
                spotlight.style.display = 'block';

                // Position card
                this.positionCard(step.position, rect);
            }
        } else {
            // Center card
            const card = document.getElementById('tutorial-card');
            card.style.left = '50%';
            card.style.top = '50%';
            card.style.transform = 'translate(-50%, -50%)';
        }

        // Event listeners
        document.getElementById('tutorial-next').addEventListener('click', () => this.next());
        document.getElementById('tutorial-close').addEventListener('click', () => this.skip());

        if (this.currentStep > 0) {
            document.getElementById('tutorial-prev').addEventListener('click', () => this.prev());
        }
    }

    positionCard(position, targetRect) {
        const card = document.getElementById('tutorial-card');
        const cardRect = card.getBoundingClientRect();
        const padding = 20;

        switch (position) {
            case 'right':
                card.style.left = targetRect.right + padding + 'px';
                card.style.top = targetRect.top + 'px';
                card.style.transform = 'none';
                break;
            case 'left':
                card.style.left = targetRect.left - cardRect.width - padding + 'px';
                card.style.top = targetRect.top + 'px';
                card.style.transform = 'none';
                break;
            case 'top':
                card.style.left = targetRect.left + 'px';
                card.style.top = targetRect.top - cardRect.height - padding + 'px';
                card.style.transform = 'none';
                break;
            case 'bottom':
                card.style.left = targetRect.left + 'px';
                card.style.top = targetRect.bottom + padding + 'px';
                card.style.transform = 'none';
                break;
        }
    }

    next() {
        this.currentStep++;
        this.showStep();
    }

    prev() {
        this.currentStep--;
        this.showStep();
    }

    skip() {
        this.complete();
    }

    complete() {
        this.isActive = false;
        if (this.overlay) {
            this.overlay.remove();
            this.overlay = null;
        }
        localStorage.setItem('acas_tutorial_completed', 'true');
    }

    shouldShow() {
        return !localStorage.getItem('acas_tutorial_completed');
    }
}

// ==========================================
// SOUND EFFECTS SYSTEM
// ==========================================
// Audio feedback for actions

class SoundSystem {
    constructor() {
        this.enabled = true;
        this.volume = 0.3;
        this.sounds = {};
        this.initSounds();
    }

    initSounds() {
        // Create audio contexts for different sound types
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    playSound(type) {
        if (!this.enabled) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        gainNode.gain.value = this.volume;

        switch (type) {
            case 'attack':
                // Red alert sound
                oscillator.frequency.value = 200;
                oscillator.type = 'sawtooth';
                gainNode.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
                oscillator.start();
                oscillator.stop(this.audioContext.currentTime + 0.3);
                break;

            case 'defense':
                // Blue shield sound
                oscillator.frequency.value = 440;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.2);
                oscillator.start();
                oscillator.stop(this.audioContext.currentTime + 0.2);
                break;

            case 'success':
                // Success chime
                oscillator.frequency.value = 523.25; // C5
                oscillator.type = 'sine';
                oscillator.start();
                oscillator.stop(this.audioContext.currentTime + 0.1);

                setTimeout(() => {
                    const osc2 = this.audioContext.createOscillator();
                    const gain2 = this.audioContext.createGain();
                    osc2.connect(gain2);
                    gain2.connect(this.audioContext.destination);
                    osc2.frequency.value = 659.25; // E5
                    osc2.type = 'sine';
                    gain2.gain.value = this.volume;
                    osc2.start();
                    osc2.stop(this.audioContext.currentTime + 0.1);
                }, 100);
                break;

            case 'error':
                // Error buzz
                oscillator.frequency.value = 100;
                oscillator.type = 'square';
                gainNode.gain.setValueAtTime(this.volume * 0.5, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);
                oscillator.start();
                oscillator.stop(this.audioContext.currentTime + 0.15);
                break;

            case 'alert':
                // Warning beep
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(this.volume, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
                oscillator.start();
                oscillator.stop(this.audioContext.currentTime + 0.1);
                break;

            case 'typing':
                // Keyboard click
                oscillator.frequency.value = 1000;
                oscillator.type = 'square';
                gainNode.gain.value = this.volume * 0.1;
                oscillator.start();
                oscillator.stop(this.audioContext.currentTime + 0.02);
                break;
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    }
}

// ==========================================
// ACHIEVEMENT SYSTEM
// ==========================================
// Gamification and progress tracking

class AchievementSystem {
    constructor() {
        this.achievements = [
            {
                id: 'first_scan',
                title: '🔍 Primer Escaneo',
                description: 'Ejecuta tu primer comando de reconocimiento',
                unlocked: false,
                points: 10
            },
            {
                id: 'credential_theft',
                title: '🔑 Ladrón de Credenciales',
                description: 'Roba credenciales de AWS exitosamente',
                unlocked: false,
                points: 25
            },
            {
                id: 's3_breach',
                title: '📦 Violación de S3',
                description: 'Accede a un bucket S3 mal configurado',
                unlocked: false,
                points: 30
            },
            {
                id: 'data_exfil',
                title: '📤 Exfiltrador',
                description: 'Exfiltra datos sensibles exitosamente',
                unlocked: false,
                points: 40
            },
            {
                id: 'backdoor_master',
                title: '🎯 Maestro del Backdoor',
                description: 'Despliega una función Lambda maliciosa',
                unlocked: false,
                points: 50
            },
            {
                id: 'defender',
                title: '🛡️ Defensor',
                description: 'Bloquea tu primer ataque exitosamente',
                unlocked: false,
                points: 20
            },
            {
                id: 'incident_responder',
                title: '🚨 Respondedor de Incidentes',
                description: 'Analiza logs de CloudTrail y detecta actividad sospechosa',
                unlocked: false,
                points: 35
            },
            {
                id: 'security_hardener',
                title: '🔒 Fortificador',
                description: 'Implementa 5 controles de seguridad diferentes',
                unlocked: false,
                points: 45
            },
            {
                id: 'perfect_defense',
                title: '💯 Defensa Perfecta',
                description: 'Alcanza una puntuación de seguridad de 100',
                unlocked: false,
                points: 100
            },
            {
                id: 'complete_scenario',
                title: '🎓 Graduado',
                description: 'Completa un escenario de ataque completo',
                unlocked: false,
                points: 75
            }
        ];

        this.loadProgress();
    }

    unlock(achievementId) {
        const achievement = this.achievements.find(a => a.id === achievementId);

        if (achievement && !achievement.unlocked) {
            achievement.unlocked = true;
            this.saveProgress();
            this.showNotification(achievement);
            return achievement;
        }

        return null;
    }

    showNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">🏆</div>
            <div class="achievement-content">
                <div class="achievement-title">¡Logro Desbloqueado!</div>
                <div class="achievement-name">${achievement.title}</div>
                <div class="achievement-desc">${achievement.description}</div>
                <div class="achievement-points">+${achievement.points} puntos</div>
            </div>
        `;

        document.body.appendChild(notification);

        // Play success sound
        if (window.soundSystem) {
            window.soundSystem.playSound('success');
        }

        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    getProgress() {
        const unlocked = this.achievements.filter(a => a.unlocked).length;
        const total = this.achievements.length;
        const points = this.achievements
            .filter(a => a.unlocked)
            .reduce((sum, a) => sum + a.points, 0);

        return { unlocked, total, points, percentage: (unlocked / total) * 100 };
    }

    saveProgress() {
        const data = this.achievements.map(a => ({
            id: a.id,
            unlocked: a.unlocked
        }));
        localStorage.setItem('acas_achievements', JSON.stringify(data));
    }

    loadProgress() {
        const saved = localStorage.getItem('acas_achievements');
        if (saved) {
            const data = JSON.parse(saved);
            data.forEach(saved => {
                const achievement = this.achievements.find(a => a.id === saved.id);
                if (achievement) {
                    achievement.unlocked = saved.unlocked;
                }
            });
        }
    }

    showPanel() {
        const panel = document.createElement('div');
        panel.className = 'achievement-panel';

        const progress = this.getProgress();

        panel.innerHTML = `
            <div class="achievement-panel-header">
                <h2>🏆 Logros</h2>
                <button class="achievement-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            </div>
            <div class="achievement-panel-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress.percentage}%"></div>
                </div>
                <div class="progress-text">${progress.unlocked} / ${progress.total} desbloqueados (${progress.points} puntos)</div>
            </div>
            <div class="achievement-panel-list">
                ${this.achievements.map(a => `
                    <div class="achievement-item ${a.unlocked ? 'unlocked' : 'locked'}">
                        <div class="achievement-item-icon">${a.unlocked ? a.title.split(' ')[0] : '🔒'}</div>
                        <div class="achievement-item-content">
                            <div class="achievement-item-title">${a.title}</div>
                            <div class="achievement-item-desc">${a.description}</div>
                            <div class="achievement-item-points">${a.points} puntos</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        document.body.appendChild(panel);
    }
}

// Create global instances
const tutorialSystem = new TutorialSystem();
const soundSystem = new SoundSystem();
const achievementSystem = new AchievementSystem();
