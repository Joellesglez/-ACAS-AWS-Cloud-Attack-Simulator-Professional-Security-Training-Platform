// ==========================================
// AWS CLOUD ATTACK SIMULATOR - MAIN ENGINE
// ==========================================
// Professional security training platform


class AWSAttackSimulator {
    constructor() {
        this.eventLog = [];
        this.init();
    }

    init() {
        // Initialize UI components
        this.attackerTerminal = new Terminal('attacker-terminal', 'attacker');
        this.defenderTerminal = new Terminal('defender-terminal', 'defender');
        this.networkViz = new NetworkVisualization('network-canvas');
        this.metricsDashboard = new MetricsDashboard('metrics-dashboard');
        this.hoverCards = new HoverCards('hover-cards');

        // Update card count
        this.updateCardCount();

        // Setup event listeners
        this.setupEventListeners();

        // Initial state update
        this.updateUI();

        // Welcome messages
        this.logEvent('System initialized. AWS environment ready.', 'info');
        this.logEvent('Red Team: Type "help" in the Red Team terminal for attack commands', 'info');
        this.logEvent('Blue Team: Type "help" in the Blue Team terminal for defense commands', 'info');
    }

    updateCardCount() {
        const cardCountEl = document.getElementById('card-count');
        if (cardCountEl && this.hoverCards) {
            cardCountEl.textContent = this.hoverCards.cards.length;
        }
    }

    setupEventListeners() {
        // Reset button
        document.getElementById('btn-reset').addEventListener('click', () => {
            this.resetEnvironment();
        });

        // Scenario button
        document.getElementById('btn-scenario').addEventListener('click', () => {
            this.loadScenario();
        });

        // Exploit events from attacker terminal
        window.addEventListener('exploit', async (e) => {
            await this.handleExploit(e.detail);
        });

        // Defense events from defender terminal
        window.addEventListener('defense', async (e) => {
            await this.handleDefense(e.detail);
        });
    }

    async handleExploit(detail) {
        const { action } = detail;

        try {
            switch (action) {
                case 'scanGit':
                    const scanResult = await exploitEngine.scanGitRepository();
                    if (scanResult.success) {
                        this.logEvent('🔴 ATTACK: Credentials found in GitHub repository!', 'attack', scanResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Found credentials!</span>`, 'success');
                        this.attackerTerminal.print(`   Access Key: ${scanResult.credentials.accessKeyId}`, 'info');
                        this.attackerTerminal.print(`   Secret Key: ${scanResult.credentials.secretAccessKey.substring(0, 20)}...`, 'info');
                        this.networkViz.updateNodeStatus('iam', 'compromised');
                        this.networkViz.addAttackPath('internet', 'iam', 'Credential Theft');
                        if (window.soundSystem) soundSystem.playSound('attack');
                        this.checkAchievements('scanGit', true);
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ No credentials found</span>`, 'error');
                        if (window.soundSystem) soundSystem.playSound('error');
                    }
                    break;

                case 'enumIAM':
                    const enumResult = await exploitEngine.enumerateIAMPermissions();
                    if (enumResult.success) {
                        this.logEvent('🔴 ATTACK: IAM permissions enumerated', 'attack', enumResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Enumeration complete!</span>`, 'success');
                        this.attackerTerminal.print(`   Policies: ${enumResult.policies.join(', ')}`, 'info');
                        this.networkViz.addAttackPath('iam', 'vpc', 'Permission Discovery');
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ ${enumResult.error}</span>`, 'error');
                    }
                    break;

                case 'enumS3':
                    const s3EnumResult = await exploitEngine.enumerateS3Buckets();
                    if (s3EnumResult.success) {
                        this.logEvent('🔴 ATTACK: S3 buckets enumerated', 'attack', s3EnumResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Found ${s3EnumResult.buckets.length} buckets:</span>`, 'success');
                        s3EnumResult.buckets.forEach(b => {
                            const status = b.publicAccess ? '<span class="text-red">[PUBLIC]</span>' : '<span class="text-green">[PRIVATE]</span>';
                            this.attackerTerminal.print(`   ${status} ${b.name}`, 'info');
                        });
                        this.networkViz.addAttackPath('vpc', 's3-backups', 'Bucket Discovery');
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ ${s3EnumResult.error}</span>`, 'error');
                    }
                    break;

                case 'accessS3':
                    const accessResult = await exploitEngine.accessS3Bucket(detail.bucket);
                    if (accessResult.success) {
                        this.logEvent(`🔴 ATTACK: Accessed S3 bucket: ${detail.bucket}`, 'attack', accessResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Bucket accessed!</span>`, 'success');
                        this.attackerTerminal.print(`   Objects found: ${accessResult.objects.length}`, 'info');
                        accessResult.objects.forEach(obj => {
                            const sensitive = obj.sensitive ? '[SENSITIVE]' : '';
                            this.attackerTerminal.print(`   - ${obj.key} ${sensitive}`, 'info');
                        });
                        this.networkViz.updateNodeStatus('s3', 'compromised');
                        this.networkViz.addAttackPath('iam', 's3', 'Bucket Access');
                        if (window.soundSystem) soundSystem.playSound('attack');
                        this.checkAchievements('accessS3', true);
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ ${accessResult.error}</span>`, 'error');
                        if (window.soundSystem) soundSystem.playSound('error');
                    }
                    break;

                case 'exfil':
                    const exfilResult = await exploitEngine.exfiltrateS3Data(detail.bucket, detail.key);
                    if (exfilResult.success) {
                        this.logEvent(`🔴 ATTACK: Data exfiltrated from ${detail.bucket}/${detail.key}`, 'attack', exfilResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Data exfiltrated!</span>`, 'success');
                        this.attackerTerminal.print(`   Sent to C2 server`, 'info');
                        this.networkViz.addAttackPath('s3-backups', 'internet', 'Data Exfiltration');
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ ${exfilResult.error}</span>`, 'error');
                    }
                    break;

                case 'deployBackdoor':
                    const backdoorResult = await exploitEngine.deployLambdaBackdoor();
                    if (backdoorResult.success) {
                        this.logEvent('🔴 ATTACK: Malicious Lambda function deployed', 'attack', backdoorResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Backdoor deployed!</span>`, 'success');
                        this.attackerTerminal.print(`   Function: ${backdoorResult.function.name}`, 'info');
                        this.networkViz.updateNodeStatus('lambda', 'compromised');
                        this.networkViz.addAttackPath('iam', 'lambda', 'Backdoor Deployment');
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ ${backdoorResult.error}</span>`, 'error');
                    }
                    break;

                case 'createKey':
                    const keyResult = await exploitEngine.createAccessKey(detail.user);
                    if (keyResult.success) {
                        this.logEvent(`🔴 ATTACK: Created access key for ${detail.user}`, 'attack', keyResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Access key created!</span>`, 'success');
                        this.attackerTerminal.print(`   Key ID: ${keyResult.credentials.accessKeyId}`, 'info');
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ ${keyResult.error}</span>`, 'error');
                    }
                    break;

                case 'exploitSSH':
                    const sshResult = await exploitEngine.exploitSSHAccess(detail.instance);
                    if (sshResult.success) {
                        this.logEvent(`🔴 ATTACK: EC2 instance compromised via SSH`, 'attack', sshResult);
                        this.attackerTerminal.print(`<span class="text-green">✅ Instance compromised!</span>`, 'success');
                        this.attackerTerminal.print(`   Instance: ${sshResult.instance.name}`, 'info');
                        this.networkViz.updateNodeStatus('ec2-web', 'compromised');
                        this.networkViz.addAttackPath('internet', 'ec2-web', 'SSH Brute Force');
                    } else {
                        this.attackerTerminal.print(`<span class="text-red">❌ ${sshResult.error}</span>`, 'error');
                    }
                    break;

                case 'status':
                    this.showAttackerStatus();
                    break;
            }
        } catch (error) {
            console.error('Exploit error:', error);
            this.attackerTerminal.print(`<span class="text-red">❌ Error: ${error.message}</span>`, 'error');
        }

        this.updateUI();
    }

    async handleDefense(detail) {
        const { action } = detail;

        try {
            switch (action) {
                case 'rotateCreds':
                    const rotateResult = defenseEngine.rotateCompromisedCredentials(detail.user);
                    if (rotateResult.success) {
                        this.logEvent(`🔵 DEFENSE: Rotated credentials for ${detail.user}`, 'defense', rotateResult);
                        this.defenderTerminal.print(`<span class="text-green">✅ Credentials rotated!</span>`, 'success');
                        this.defenderTerminal.print(`   New Key: ${rotateResult.newKeyId}`, 'info');
                        this.networkViz.updateNodeStatus('iam', 'secure');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${rotateResult.error}</span>`, 'error');
                    }
                    break;

                case 'enableMFA':
                    const mfaResult = defenseEngine.enableMFAForUser(detail.user);
                    if (mfaResult.success) {
                        this.logEvent(`🔵 DEFENSE: Enabled MFA for ${detail.user}`, 'defense');
                        this.defenderTerminal.print(`<span class="text-green">✅ MFA enabled!</span>`, 'success');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${mfaResult.error}</span>`, 'error');
                    }
                    break;

                case 'leastPrivilege':
                    const privResult = defenseEngine.implementLeastPrivilege(detail.user, ['ReadOnlyAccess']);
                    if (privResult.success) {
                        this.logEvent(`🔵 DEFENSE: Applied least privilege to ${detail.user}`, 'defense', privResult);
                        this.defenderTerminal.print(`<span class="text-green">✅ Least privilege applied!</span>`, 'success');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${privResult.error}</span>`, 'error');
                    }
                    break;

                case 'blockS3Public':
                    const blockResult = defenseEngine.blockS3PublicAccess(detail.bucket);
                    if (blockResult.success) {
                        this.logEvent(`🔵 DEFENSE: Blocked public access for ${detail.bucket}`, 'defense');
                        this.defenderTerminal.print(`<span class="text-green">✅ Public access blocked!</span>`, 'success');
                        this.networkViz.updateNodeStatus('s3-backups', 'secure');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${blockResult.error}</span>`, 'error');
                    }
                    break;

                case 'encryptS3':
                    const encryptResult = defenseEngine.enableS3Encryption(detail.bucket);
                    if (encryptResult.success) {
                        this.logEvent(`🔵 DEFENSE: Enabled encryption for ${detail.bucket}`, 'defense');
                        this.defenderTerminal.print(`<span class="text-green">✅ Encryption enabled!</span>`, 'success');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${encryptResult.error}</span>`, 'error');
                    }
                    break;

                case 'restrictSG':
                    const sgResult = defenseEngine.restrictSecurityGroup(detail.sgId);
                    if (sgResult.success) {
                        this.logEvent(`🔵 DEFENSE: Restricted security group ${detail.sgId}`, 'defense', sgResult);
                        this.defenderTerminal.print(`<span class="text-green">✅ Security group restricted!</span>`, 'success');
                        this.networkViz.updateNodeStatus('ec2-web', 'secure');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${sgResult.error}</span>`, 'error');
                    }
                    break;

                case 'enableFlowLogs':
                    const flowResult = defenseEngine.enableVPCFlowLogs();
                    if (flowResult.success) {
                        this.logEvent('🔵 DEFENSE: Enabled VPC Flow Logs', 'defense');
                        this.defenderTerminal.print(`<span class="text-green">✅ VPC Flow Logs enabled!</span>`, 'success');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${flowResult.error}</span>`, 'error');
                    }
                    break;

                case 'removeLambda':
                    const lambdaResult = defenseEngine.removeMaliciousLambda(detail.name);
                    if (lambdaResult.success) {
                        this.logEvent(`🔵 DEFENSE: Removed malicious Lambda ${detail.name}`, 'defense');
                        this.defenderTerminal.print(`<span class="text-green">✅ Malicious Lambda removed!</span>`, 'success');
                        this.networkViz.updateNodeStatus('lambda', 'secure');
                        this.metricsDashboard.incrementDefenseActions();
                    } else {
                        this.defenderTerminal.print(`<span class="text-red">❌ ${lambdaResult.error}</span>`, 'error');
                    }
                    break;

                case 'analyzeCloudTrail':
                    const ctResult = defenseEngine.analyzeCloudTrailLogs();
                    this.logEvent('🔵 DEFENSE: Analyzed CloudTrail logs', 'defense', ctResult);
                    this.defenderTerminal.print(`<span class="text-cyan">📊 CloudTrail Analysis:</span>`, 'info');
                    this.defenderTerminal.print(`   Total events: ${ctResult.totalEvents}`, 'info');
                    this.defenderTerminal.print(`   Suspicious patterns: ${ctResult.suspiciousEvents.length}`, 'info');
                    ctResult.suspiciousEvents.forEach(event => {
                        this.defenderTerminal.print(`   - ${event.type} (${event.severity})`, 'warning');
                    });
                    this.metricsDashboard.incrementDefenseActions();
                    break;

                case 'reviewGuardDuty':
                    const gdResult = defenseEngine.reviewGuardDutyFindings();
                    this.logEvent('🔵 DEFENSE: Reviewed GuardDuty findings', 'defense', gdResult);
                    this.defenderTerminal.print(`<span class="text-cyan">🔍 GuardDuty Review:</span>`, 'info');
                    this.defenderTerminal.print(`   Total findings: ${gdResult.findings.length}`, 'info');
                    this.defenderTerminal.print(`   Critical findings: ${gdResult.criticalFindings.length}`, 'info');
                    gdResult.criticalFindings.forEach(finding => {
                        this.defenderTerminal.print(`   - ${finding.title}`, 'warning');
                    });
                    this.metricsDashboard.incrementDefenseActions();
                    break;

                case 'autoResponse':
                    const autoResult = defenseEngine.automatedIncidentResponse();
                    this.logEvent('🔵 DEFENSE: Automated incident response executed', 'defense', autoResult);
                    this.defenderTerminal.print(`<span class="text-green">✅ Automated response complete!</span>`, 'success');
                    this.defenderTerminal.print(`   Actions taken: ${autoResult.actionsTaken}`, 'info');
                    this.metricsDashboard.incrementDefenseActions();
                    break;

                case 'status':
                    this.showDefenderStatus();
                    break;
            }
        } catch (error) {
            console.error('Defense error:', error);
            this.defenderTerminal.print(`<span class="text-red">❌ Error: ${error.message}</span>`, 'error');
        }

        this.updateUI();
    }

    showAttackerStatus() {
        const state = awsEnv.attackerState;
        this.attackerTerminal.print(`<span class="text-cyan">🎯 Attack Status:</span>`, 'info');
        this.attackerTerminal.print(`   Has Credentials: ${state.hasCredentials}`, 'info');
        this.attackerTerminal.print(`   Current User: ${state.currentUser?.name || 'None'}`, 'info');
        this.attackerTerminal.print(`   Discovered Resources: ${state.discoveredResources.length}`, 'info');
        this.attackerTerminal.print(`   Compromised Resources: ${state.compromisedResources.length}`, 'info');
        this.attackerTerminal.print(`   Persistence Mechanisms: ${state.persistenceMechanisms.length}`, 'info');
        this.attackerTerminal.print(`   Exfiltrated Data: ${state.exfiltratedData.length}`, 'info');
    }

    showDefenderStatus() {
        const state = awsEnv.getState();
        this.defenderTerminal.print(`<span class="text-cyan">🛡️ Defense Status:</span>`, 'info');
        this.defenderTerminal.print(`   Security Score: ${defenseEngine.getScore()}`, 'info');
        this.defenderTerminal.print(`   IAM Users: ${state.iam.totalUsers} (${state.iam.compromisedUsers} compromised)`, 'info');
        this.defenderTerminal.print(`   S3 Buckets: ${state.s3.totalBuckets} (${state.s3.publicBuckets} public)`, 'info');
        this.defenderTerminal.print(`   EC2 Instances: ${state.ec2.totalInstances} (${state.ec2.compromisedInstances} compromised)`, 'info');
        this.defenderTerminal.print(`   Lambda Functions: ${state.lambda.totalFunctions} (${state.lambda.maliciousFunctions} malicious)`, 'info');
        this.defenderTerminal.print(`   CloudTrail Events: ${state.cloudTrail.totalEvents}`, 'info');
        this.defenderTerminal.print(`   GuardDuty Findings: ${state.guardDuty.totalFindings}`, 'info');
    }

    logEvent(message, type = 'info', details = null) {
        const event = {
            timestamp: new Date().toISOString(),
            message,
            type,
            details
        };
        this.eventLog.push(event);

        // Add to UI
        const eventLogEl = document.getElementById('event-log');
        const eventEl = document.createElement('div');
        eventEl.className = `event-item event-${type}`;

        const timestamp = new Date(event.timestamp).toLocaleTimeString();
        eventEl.innerHTML = `
            <div class="event-timestamp">${timestamp}</div>
            <div class="event-message">${message}</div>
            ${details ? `<div class="event-details">${JSON.stringify(details, null, 2)}</div>` : ''}
        `;

        eventLogEl.insertBefore(eventEl, eventLogEl.firstChild);

        // Update event count
        document.getElementById('event-count').textContent = this.eventLog.length;
    }

    updateUI() {
        const state = awsEnv.getState();
        this.metricsDashboard.update(state);
    }

    resetEnvironment() {
        awsEnv.reset();
        exploitEngine.reset();
        defenseEngine.reset();
        this.eventLog = [];

        document.getElementById('event-log').innerHTML = '';
        document.getElementById('event-count').textContent = '0';

        this.networkViz.clearAttackPaths();
        this.networkViz.nodes.forEach(node => {
            if (node.id === 's3-backups' || node.id === 'ec2-web') {
                node.status = 'vulnerable';
            } else if (node.id === 's3-internal') {
                node.status = 'secure';
            } else if (node.id === 'cloudtrail' || node.id === 'guardduty') {
                node.status = 'active';
            } else {
                node.status = 'normal';
            }
        });

        this.updateUI();
        this.logEvent('Environment reset. All systems restored to initial state.', 'info');
    }

    loadScenario() {
        this.logEvent('Loading attack scenario: CI/CD Credential Compromise', 'info');
        this.attackerTerminal.print(`<span class="text-cyan">📋 Scenario Loaded: CI/CD Credential Compromise</span>`, 'info');
        this.attackerTerminal.print(`   Objective: Gain access to AWS environment and exfiltrate data`, 'info');
        this.attackerTerminal.print(`   Start with: scan-git`, 'info');

        this.defenderTerminal.print(`<span class="text-cyan">📋 Blue Team Mission: Detect and Respond</span>`, 'info');
        this.defenderTerminal.print(`   Monitor CloudTrail and GuardDuty for suspicious activity`, 'info');
        this.defenderTerminal.print(`   Implement security controls to prevent data exfiltration`, 'info');
    }

    // Check and unlock achievements
    checkAchievements(action, success) {
        if (!window.achievementSystem) return;

        if (action === 'scanGit' && success) {
            achievementSystem.unlock('first_scan');
            achievementSystem.unlock('credential_theft');
        } else if (action === 'accessS3' && success) {
            achievementSystem.unlock('s3_breach');
        } else if (action === 'exfilData' && success) {
            achievementSystem.unlock('data_exfil');
        } else if (action === 'deployBackdoor' && success) {
            achievementSystem.unlock('backdoor_master');
        } else if (action === 'rotateCreds' && success) {
            achievementSystem.unlock('defender');
        } else if (action === 'analyzeCloudTrail' && success) {
            achievementSystem.unlock('incident_responder');
        }

        // Check for security hardener
        if (defenseEngine.remediationActions.length >= 5) {
            const uniqueActions = new Set(defenseEngine.remediationActions.map(a => a.action));
            if (uniqueActions.size >= 5) {
                achievementSystem.unlock('security_hardener');
            }
        }

        // Check for perfect defense
        const state = awsEnv.getState();
        const securityScore = 100 - (
            (state.iam.compromisedUsers * 20) +
            (state.s3.publicBuckets * 20) +
            (state.ec2.compromisedInstances * 20) +
            (state.lambda.maliciousFunctions * 20)
        );
        if (securityScore >= 100) {
            achievementSystem.unlock('perfect_defense');
        }

        // Update achievement badge
        const progress = achievementSystem.getProgress();
        const badge = document.getElementById('achievement-badge');
        if (badge) {
            badge.textContent = progress.unlocked;
        }
    }
}

// Initialize application
const simulator = new AWSAttackSimulator();

// Setup enhancement buttons after DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
    // Help/Tutorial button
    const helpBtn = document.getElementById('btn-help');
    if (helpBtn && window.tutorialSystem) {
        helpBtn.addEventListener('click', () => {
            tutorialSystem.start();
        });

        // Auto-start tutorial for first-time users
        setTimeout(() => {
            if (tutorialSystem.shouldShow()) {
                tutorialSystem.start();
            }
        }, 1000);
    }

    // Achievements button
    const achievementsBtn = document.getElementById('btn-achievements');
    if (achievementsBtn && window.achievementSystem) {
        achievementsBtn.addEventListener('click', () => {
            achievementSystem.showPanel();
        });
    }

    // Sound toggle button
    const soundBtn = document.getElementById('btn-sound');
    if (soundBtn && window.soundSystem) {
        soundBtn.addEventListener('click', () => {
            const enabled = soundSystem.toggle();
            soundBtn.textContent = enabled ? '🔊' : '🔇';
            soundBtn.classList.toggle('muted', !enabled);
        });
    }
});
