// ==========================================
// AWS ENVIRONMENT SIMULATION
// ==========================================
// Realistic AWS service state simulation for security training

class AWSEnvironment {
    constructor() {
        this.reset();
    }

    reset() {
        this.iam = {
            users: [
                {
                    name: 'admin-user',
                    accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
                    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
                    policies: ['AdministratorAccess'],
                    mfaEnabled: false,
                    compromised: false
                },
                {
                    name: 'ci-cd-user',
                    accessKeyId: 'AKIAI44QH8DHBEXAMPLE',
                    secretAccessKey: 'je7MtGbClwBF/2Zp9Utk/h3yCo8nvbEXAMPLEKEY',
                    policies: ['PowerUserAccess'],
                    mfaEnabled: false,
                    compromised: false,
                    exposedInGit: true // Hardcoded in repository
                },
                {
                    name: 'developer',
                    accessKeyId: 'AKIAJF7EXAMPLE',
                    secretAccessKey: 'bXt8/3KpqZnFEMI/K7MDENG/bPxRfiCYEXAMPLE',
                    policies: ['ReadOnlyAccess'],
                    mfaEnabled: true,
                    compromised: false
                }
            ],
            roles: [
                {
                    name: 'LambdaExecutionRole',
                    assumeRolePolicy: {
                        Version: '2012-10-17',
                        Statement: [{
                            Effect: 'Allow',
                            Principal: { Service: 'lambda.amazonaws.com' },
                            Action: 'sts:AssumeRole'
                        }]
                    },
                    policies: ['AWSLambdaBasicExecutionRole', 'AmazonS3FullAccess']
                },
                {
                    name: 'EC2InstanceRole',
                    assumeRolePolicy: {
                        Version: '2012-10-17',
                        Statement: [{
                            Effect: 'Allow',
                            Principal: { Service: 'ec2.amazonaws.com' },
                            Action: 'sts:AssumeRole'
                        }]
                    },
                    policies: ['AmazonEC2ReadOnlyAccess']
                }
            ],
            policies: {
                'AdministratorAccess': {
                    Version: '2012-10-17',
                    Statement: [{
                        Effect: 'Allow',
                        Action: '*',
                        Resource: '*'
                    }]
                },
                'PowerUserAccess': {
                    Version: '2012-10-17',
                    Statement: [{
                        Effect: 'Allow',
                        Action: ['*'],
                        Resource: '*',
                        Condition: {
                            StringNotEquals: {
                                'iam:PassRole': '*'
                            }
                        }
                    }]
                }
            }
        };

        this.s3 = {
            buckets: [
                {
                    name: 'company-public-assets',
                    region: 'us-east-1',
                    publicAccess: true,
                    encryption: false,
                    versioning: false,
                    objects: [
                        { key: 'logo.png', size: 45678, public: true },
                        { key: 'styles.css', size: 12345, public: true }
                    ]
                },
                {
                    name: 'company-backups',
                    region: 'us-east-1',
                    publicAccess: false,
                    encryption: false,
                    versioning: true,
                    bucketPolicy: null, // Misconfigured - should have policy
                    objects: [
                        { key: 'database-backup-2024.sql', size: 5242880, sensitive: true },
                        { key: 'customer-data.csv', size: 1048576, sensitive: true }
                    ]
                },
                {
                    name: 'internal-documents',
                    region: 'us-west-2',
                    publicAccess: false,
                    encryption: true,
                    versioning: true,
                    bucketPolicy: {
                        Version: '2012-10-17',
                        Statement: [{
                            Effect: 'Deny',
                            Principal: '*',
                            Action: 's3:*',
                            Resource: 'arn:aws:s3:::internal-documents/*',
                            Condition: {
                                Bool: { 'aws:SecureTransport': 'false' }
                            }
                        }]
                    },
                    objects: [
                        { key: 'financial-report-q4.pdf', size: 987654, sensitive: true }
                    ]
                }
            ]
        };

        this.ec2 = {
            instances: [
                {
                    id: 'i-0123456789abcdef0',
                    name: 'web-server-prod',
                    state: 'running',
                    publicIp: '54.123.45.67',
                    privateIp: '10.0.1.50',
                    securityGroups: ['sg-web-prod'],
                    iamRole: 'EC2InstanceRole',
                    compromised: false
                },
                {
                    id: 'i-0abcdef123456789',
                    name: 'database-server',
                    state: 'running',
                    publicIp: null,
                    privateIp: '10.0.2.100',
                    securityGroups: ['sg-database'],
                    iamRole: null,
                    compromised: false
                }
            ],
            securityGroups: [
                {
                    id: 'sg-web-prod',
                    name: 'web-production',
                    inboundRules: [
                        { protocol: 'tcp', port: 80, source: '0.0.0.0/0' },
                        { protocol: 'tcp', port: 443, source: '0.0.0.0/0' },
                        { protocol: 'tcp', port: 22, source: '0.0.0.0/0' } // VULNERABLE!
                    ],
                    outboundRules: [
                        { protocol: '-1', port: 'all', destination: '0.0.0.0/0' }
                    ]
                },
                {
                    id: 'sg-database',
                    name: 'database-security',
                    inboundRules: [
                        { protocol: 'tcp', port: 3306, source: '10.0.1.0/24' }
                    ],
                    outboundRules: [
                        { protocol: '-1', port: 'all', destination: '0.0.0.0/0' }
                    ]
                }
            ]
        };

        this.lambda = {
            functions: [
                {
                    name: 'data-processor',
                    runtime: 'nodejs18.x',
                    role: 'LambdaExecutionRole',
                    environment: {
                        DB_HOST: 'db.internal.company.com',
                        API_KEY: 'sk-1234567890abcdef'
                    },
                    code: 'exports.handler = async (event) => { /* legitimate code */ }',
                    malicious: false
                }
            ]
        };

        this.cloudTrail = {
            enabled: true,
            events: [],
            s3Bucket: 'cloudtrail-logs-company'
        };

        this.guardDuty = {
            enabled: true,
            findings: []
        };

        this.vpc = {
            id: 'vpc-0123456789',
            cidr: '10.0.0.0/16',
            subnets: [
                { id: 'subnet-public-1', cidr: '10.0.1.0/24', public: true },
                { id: 'subnet-private-1', cidr: '10.0.2.0/24', public: false }
            ],
            flowLogsEnabled: false // VULNERABLE!
        };

        this.attackerState = {
            hasCredentials: false,
            currentUser: null,
            discoveredResources: [],
            compromisedResources: [],
            persistenceMechanisms: [],
            exfiltratedData: []
        };
    }

    // IAM Operations
    getUser(accessKeyId) {
        return this.iam.users.find(u => u.accessKeyId === accessKeyId);
    }

    getUserByName(name) {
        return this.iam.users.find(u => u.name === name);
    }

    rotateCredentials(userName) {
        const user = this.getUserByName(userName);
        if (user) {
            user.accessKeyId = 'AKIA' + Math.random().toString(36).substr(2, 16).toUpperCase();
            user.secretAccessKey = Math.random().toString(36).substr(2, 40);
            user.compromised = false;
            return true;
        }
        return false;
    }

    enableMFA(userName) {
        const user = this.getUserByName(userName);
        if (user) {
            user.mfaEnabled = true;
            return true;
        }
        return false;
    }

    // S3 Operations
    getBucket(bucketName) {
        return this.s3.buckets.find(b => b.name === bucketName);
    }

    setBucketPolicy(bucketName, policy) {
        const bucket = this.getBucket(bucketName);
        if (bucket) {
            bucket.bucketPolicy = policy;
            return true;
        }
        return false;
    }

    blockPublicAccess(bucketName) {
        const bucket = this.getBucket(bucketName);
        if (bucket) {
            bucket.publicAccess = false;
            return true;
        }
        return false;
    }

    enableEncryption(bucketName) {
        const bucket = this.getBucket(bucketName);
        if (bucket) {
            bucket.encryption = true;
            return true;
        }
        return false;
    }

    // CloudTrail Operations
    logEvent(eventName, user, resource, details = {}) {
        const event = {
            timestamp: new Date().toISOString(),
            eventName,
            userIdentity: {
                type: 'IAMUser',
                principalId: user?.accessKeyId || 'UNKNOWN',
                arn: `arn:aws:iam::123456789012:user/${user?.name || 'unknown'}`
            },
            sourceIPAddress: details.sourceIp || '203.0.113.42',
            userAgent: details.userAgent || 'aws-cli/2.13.0',
            requestParameters: details.requestParameters || {},
            responseElements: details.responseElements || {},
            resource
        };
        this.cloudTrail.events.push(event);

        // Check for suspicious activity
        this.analyzeEvent(event);

        return event;
    }

    analyzeEvent(event) {
        // Detect suspicious patterns
        const suspiciousPatterns = [
            { pattern: /List.*/, threshold: 10, message: 'Excessive enumeration detected' },
            { pattern: /GetAccessKey|CreateAccessKey/, threshold: 1, message: 'Credential manipulation detected' },
            { pattern: /AssumeRole/, threshold: 5, message: 'Unusual role assumption activity' }
        ];

        suspiciousPatterns.forEach(({ pattern, threshold, message }) => {
            const recentEvents = this.cloudTrail.events
                .filter(e => pattern.test(e.eventName))
                .slice(-threshold);

            if (recentEvents.length >= threshold) {
                this.createGuardDutyFinding('UnauthorizedAccess', message, event);
            }
        });
    }

    createGuardDutyFinding(type, message, event) {
        const finding = {
            id: `finding-${Date.now()}`,
            type: `${type}:IAMUser/AnomalousBehavior`,
            severity: type === 'UnauthorizedAccess' ? 'HIGH' : 'MEDIUM',
            title: message,
            description: `Detected suspicious activity: ${event.eventName}`,
            resource: event.resource,
            timestamp: new Date().toISOString(),
            details: event
        };
        this.guardDuty.findings.push(finding);
        return finding;
    }

    // Security Group Operations
    updateSecurityGroup(sgId, inboundRules, outboundRules) {
        const sg = this.ec2.securityGroups.find(s => s.id === sgId);
        if (sg) {
            if (inboundRules) sg.inboundRules = inboundRules;
            if (outboundRules) sg.outboundRules = outboundRules;
            return true;
        }
        return false;
    }

    // VPC Operations
    enableVPCFlowLogs() {
        this.vpc.flowLogsEnabled = true;
        return true;
    }

    // Get environment state for UI
    getState() {
        return {
            iam: {
                totalUsers: this.iam.users.length,
                compromisedUsers: this.iam.users.filter(u => u.compromised).length,
                mfaEnabled: this.iam.users.filter(u => u.mfaEnabled).length
            },
            s3: {
                totalBuckets: this.s3.buckets.length,
                publicBuckets: this.s3.buckets.filter(b => b.publicAccess).length,
                encryptedBuckets: this.s3.buckets.filter(b => b.encryption).length
            },
            ec2: {
                totalInstances: this.ec2.instances.length,
                compromisedInstances: this.ec2.instances.filter(i => i.compromised).length
            },
            lambda: {
                totalFunctions: this.lambda.functions.length,
                maliciousFunctions: this.lambda.functions.filter(f => f.malicious).length
            },
            cloudTrail: {
                enabled: this.cloudTrail.enabled,
                totalEvents: this.cloudTrail.events.length
            },
            guardDuty: {
                enabled: this.guardDuty.enabled,
                totalFindings: this.guardDuty.findings.length,
                criticalFindings: this.guardDuty.findings.filter(f => f.severity === 'HIGH').length
            },
            attacker: this.attackerState
        };
    }
}

// Create singleton instance as global variable
const awsEnv = new AWSEnvironment();
