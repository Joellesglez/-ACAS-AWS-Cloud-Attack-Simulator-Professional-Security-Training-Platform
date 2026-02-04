// ==========================================
// DEFENSE ENGINE
// ==========================================
// Blue Team security controls and remediation

class DefenseEngine {
    constructor() {
        this.defenseLog = [];
        this.score = 0;
        this.remediationActions = [];
    }

    log(message, type = 'info', points = 0) {
        const entry = {
            timestamp: new Date().toISOString(),
            message,
            type,
            points
        };
        this.defenseLog.push(entry);
        if (points !== 0) {
            this.score += points;
        }
        return entry;
    }

    // ==========================================
    // IAM SECURITY CONTROLS
    // ==========================================
    rotateCompromisedCredentials(userName) {
        const user = awsEnv.getUserByName(userName);
        if (!user) {
            this.log(`❌ User not found: ${userName}`, 'error', -5);
            return { success: false, error: 'User not found' };
        }

        if (!user.compromised) {
            this.log(`⚠️ User ${userName} is not compromised`, 'warning', -10);
            return { success: false, error: 'User not compromised' };
        }

        const oldKeyId = user.accessKeyId;
        awsEnv.rotateCredentials(userName);

        this.log(`✅ Rotated credentials for ${userName}`, 'success', 25);
        this.log(`   Old key: ${oldKeyId} → New key: ${user.accessKeyId}`, 'info');

        // If this was the attacker's current credentials, they lose access
        if (awsEnv.attackerState.currentUser?.name === userName) {
            awsEnv.attackerState.hasCredentials = false;
            awsEnv.attackerState.currentUser = null;
            this.log(`🛡️ Attacker access revoked!`, 'success', 15);
        }

        this.remediationActions.push({
            action: 'rotate-credentials',
            target: userName,
            timestamp: new Date().toISOString()
        });

        return { success: true, newKeyId: user.accessKeyId };
    }

    enableMFAForUser(userName) {
        const user = awsEnv.getUserByName(userName);
        if (!user) {
            this.log(`❌ User not found: ${userName}`, 'error', -5);
            return { success: false, error: 'User not found' };
        }

        if (user.mfaEnabled) {
            this.log(`⚠️ MFA already enabled for ${userName}`, 'warning', 0);
            return { success: false, error: 'MFA already enabled' };
        }

        awsEnv.enableMFA(userName);
        this.log(`✅ Enabled MFA for ${userName}`, 'success', 20);

        this.remediationActions.push({
            action: 'enable-mfa',
            target: userName,
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    implementLeastPrivilege(userName, newPolicies) {
        const user = awsEnv.getUserByName(userName);
        if (!user) {
            this.log(`❌ User not found: ${userName}`, 'error', -5);
            return { success: false, error: 'User not found' };
        }

        const oldPolicies = [...user.policies];
        user.policies = newPolicies;

        // Check if this actually reduces permissions
        const reducedPrivileges = !newPolicies.includes('AdministratorAccess') &&
            !newPolicies.includes('PowerUserAccess');

        if (reducedPrivileges) {
            this.log(`✅ Applied least privilege to ${userName}`, 'success', 30);
            this.log(`   Old: ${oldPolicies.join(', ')} → New: ${newPolicies.join(', ')}`, 'info');
        } else {
            this.log(`⚠️ Policies still too permissive for ${userName}`, 'warning', 5);
        }

        this.remediationActions.push({
            action: 'least-privilege',
            target: userName,
            oldPolicies,
            newPolicies,
            timestamp: new Date().toISOString()
        });

        return { success: true, oldPolicies, newPolicies };
    }

    // ==========================================
    // S3 SECURITY CONTROLS
    // ==========================================
    blockS3PublicAccess(bucketName) {
        const bucket = awsEnv.getBucket(bucketName);
        if (!bucket) {
            this.log(`❌ Bucket not found: ${bucketName}`, 'error', -5);
            return { success: false, error: 'Bucket not found' };
        }

        if (!bucket.publicAccess) {
            this.log(`⚠️ Bucket ${bucketName} is already private`, 'warning', 0);
            return { success: false, error: 'Already private' };
        }

        awsEnv.blockPublicAccess(bucketName);
        this.log(`✅ Blocked public access for ${bucketName}`, 'success', 25);

        this.remediationActions.push({
            action: 'block-public-access',
            target: bucketName,
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    enableS3Encryption(bucketName) {
        const bucket = awsEnv.getBucket(bucketName);
        if (!bucket) {
            this.log(`❌ Bucket not found: ${bucketName}`, 'error', -5);
            return { success: false, error: 'Bucket not found' };
        }

        if (bucket.encryption) {
            this.log(`⚠️ Encryption already enabled for ${bucketName}`, 'warning', 0);
            return { success: false, error: 'Already encrypted' };
        }

        awsEnv.enableEncryption(bucketName);
        this.log(`✅ Enabled encryption for ${bucketName}`, 'success', 20);

        this.remediationActions.push({
            action: 'enable-encryption',
            target: bucketName,
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    applyS3BucketPolicy(bucketName, policy) {
        const bucket = awsEnv.getBucket(bucketName);
        if (!bucket) {
            this.log(`❌ Bucket not found: ${bucketName}`, 'error', -5);
            return { success: false, error: 'Bucket not found' };
        }

        // Validate policy structure
        if (!policy.Version || !policy.Statement) {
            this.log(`❌ Invalid bucket policy format`, 'error', -10);
            return { success: false, error: 'Invalid policy' };
        }

        awsEnv.setBucketPolicy(bucketName, policy);

        // Check if policy is restrictive
        const hasExplicitDeny = policy.Statement.some(s => s.Effect === 'Deny');
        const points = hasExplicitDeny ? 30 : 15;

        this.log(`✅ Applied bucket policy to ${bucketName}`, 'success', points);

        this.remediationActions.push({
            action: 'apply-bucket-policy',
            target: bucketName,
            policy,
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    // ==========================================
    // NETWORK SECURITY CONTROLS
    // ==========================================
    restrictSecurityGroup(sgId, allowedSources = ['10.0.0.0/8']) {
        const sg = awsEnv.ec2.securityGroups.find(s => s.id === sgId);
        if (!sg) {
            this.log(`❌ Security group not found: ${sgId}`, 'error', -5);
            return { success: false, error: 'Security group not found' };
        }

        // Remove rules that allow 0.0.0.0/0
        const oldRules = [...sg.inboundRules];
        sg.inboundRules = sg.inboundRules.map(rule => {
            if (rule.source === '0.0.0.0/0' && rule.port !== 80 && rule.port !== 443) {
                return { ...rule, source: allowedSources[0] };
            }
            return rule;
        });

        const rulesChanged = JSON.stringify(oldRules) !== JSON.stringify(sg.inboundRules);

        if (rulesChanged) {
            this.log(`✅ Restricted security group ${sg.name}`, 'success', 30);
            this.log(`   Removed public access to sensitive ports`, 'info');
        } else {
            this.log(`⚠️ Security group ${sg.name} already restricted`, 'warning', 5);
        }

        this.remediationActions.push({
            action: 'restrict-security-group',
            target: sgId,
            oldRules,
            newRules: sg.inboundRules,
            timestamp: new Date().toISOString()
        });

        return { success: true, oldRules, newRules: sg.inboundRules };
    }

    enableVPCFlowLogs() {
        if (awsEnv.vpc.flowLogsEnabled) {
            this.log(`⚠️ VPC Flow Logs already enabled`, 'warning', 0);
            return { success: false, error: 'Already enabled' };
        }

        awsEnv.enableVPCFlowLogs();
        this.log(`✅ Enabled VPC Flow Logs`, 'success', 25);

        this.remediationActions.push({
            action: 'enable-vpc-flow-logs',
            target: awsEnv.vpc.id,
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    // ==========================================
    // LAMBDA SECURITY CONTROLS
    // ==========================================
    removeMaliciousLambda(functionName) {
        const funcIndex = awsEnv.lambda.functions.findIndex(f => f.name === functionName);
        if (funcIndex === -1) {
            this.log(`❌ Lambda function not found: ${functionName}`, 'error', -5);
            return { success: false, error: 'Function not found' };
        }

        const func = awsEnv.lambda.functions[funcIndex];

        if (!func.malicious) {
            this.log(`⚠️ Function ${functionName} is not malicious`, 'warning', -15);
            return { success: false, error: 'Not a malicious function' };
        }

        awsEnv.lambda.functions.splice(funcIndex, 1);
        this.log(`✅ Removed malicious Lambda: ${functionName}`, 'success', 40);

        // Remove from attacker persistence
        awsEnv.attackerState.persistenceMechanisms =
            awsEnv.attackerState.persistenceMechanisms.filter(p => p.name !== functionName);

        this.remediationActions.push({
            action: 'remove-malicious-lambda',
            target: functionName,
            timestamp: new Date().toISOString()
        });

        return { success: true };
    }

    // ==========================================
    // MONITORING & DETECTION
    // ==========================================
    analyzeCloudTrailLogs(filters = {}) {
        const events = awsEnv.cloudTrail.events;

        this.log(`🔍 Analyzing ${events.length} CloudTrail events...`, 'info');

        // Detect suspicious patterns
        const suspiciousEvents = [];

        // Pattern 1: Excessive enumeration
        const enumerationEvents = events.filter(e =>
            e.eventName.startsWith('List') || e.eventName.startsWith('Describe')
        );
        if (enumerationEvents.length > 10) {
            suspiciousEvents.push({
                type: 'Excessive Enumeration',
                count: enumerationEvents.length,
                severity: 'MEDIUM'
            });
        }

        // Pattern 2: Credential manipulation
        const credentialEvents = events.filter(e =>
            e.eventName.includes('AccessKey') || e.eventName.includes('Password')
        );
        if (credentialEvents.length > 0) {
            suspiciousEvents.push({
                type: 'Credential Manipulation',
                count: credentialEvents.length,
                severity: 'HIGH'
            });
        }

        // Pattern 3: Unusual source IP
        const ipCounts = {};
        events.forEach(e => {
            ipCounts[e.sourceIPAddress] = (ipCounts[e.sourceIPAddress] || 0) + 1;
        });
        const suspiciousIPs = Object.entries(ipCounts)
            .filter(([ip, count]) => count > 5 && ip.startsWith('203.'))
            .map(([ip, count]) => ({ ip, count }));

        if (suspiciousIPs.length > 0) {
            suspiciousEvents.push({
                type: 'Unusual Source IP',
                ips: suspiciousIPs,
                severity: 'HIGH'
            });
        }

        if (suspiciousEvents.length > 0) {
            this.log(`⚠️ Found ${suspiciousEvents.length} suspicious patterns`, 'warning', 20);
            suspiciousEvents.forEach(event => {
                this.log(`   - ${event.type} (${event.severity})`, 'warning');
            });
        } else {
            this.log(`✅ No suspicious activity detected`, 'success', 10);
        }

        return { suspiciousEvents, totalEvents: events.length };
    }

    reviewGuardDutyFindings() {
        const findings = awsEnv.guardDuty.findings;

        this.log(`🔍 Reviewing ${findings.length} GuardDuty findings...`, 'info');

        const criticalFindings = findings.filter(f => f.severity === 'HIGH');

        if (criticalFindings.length > 0) {
            this.log(`🚨 Found ${criticalFindings.length} critical findings!`, 'warning', 15);
            criticalFindings.forEach(finding => {
                this.log(`   - ${finding.title}`, 'warning');
            });
        } else {
            this.log(`✅ No critical findings`, 'success', 5);
        }

        return { findings, criticalFindings };
    }

    // ==========================================
    // AUTOMATED RESPONSE
    // ==========================================
    automatedIncidentResponse() {
        this.log(`🤖 Initiating automated incident response...`, 'info');

        let actionsToken = 0;

        // 1. Rotate compromised credentials
        const compromisedUsers = awsEnv.iam.users.filter(u => u.compromised);
        compromisedUsers.forEach(user => {
            this.rotateCompromisedCredentials(user.name);
            actionsToken++;
        });

        // 2. Block public S3 buckets with sensitive data
        const vulnerableBuckets = awsEnv.s3.buckets.filter(b =>
            b.publicAccess && b.objects.some(o => o.sensitive)
        );
        vulnerableBuckets.forEach(bucket => {
            this.blockS3PublicAccess(bucket.name);
            actionsToken++;
        });

        // 3. Remove malicious Lambda functions
        const maliciousFunctions = awsEnv.lambda.functions.filter(f => f.malicious);
        maliciousFunctions.forEach(func => {
            this.removeMaliciousLambda(func.name);
            actionsToken++;
        });

        // 4. Enable VPC Flow Logs if not enabled
        if (!awsEnv.vpc.flowLogsEnabled) {
            this.enableVPCFlowLogs();
            actionsToken++;
        }

        this.log(`✅ Automated response completed: ${actionsToken} actions taken`, 'success', actionsToken * 10);

        return { actionsTaken: actionsToken };
    }

    getScore() {
        return this.score;
    }

    getDefenseLog() {
        return this.defenseLog;
    }

    reset() {
        this.defenseLog = [];
        this.score = 0;
        this.remediationActions = [];
    }
}

const defenseEngine = new DefenseEngine();
