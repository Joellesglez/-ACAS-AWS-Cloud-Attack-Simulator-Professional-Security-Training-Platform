export default {
    name: "AWS CI/CD Credential Abuse",
    steps: [
        {
            name: "Credenciales AWS filtradas en CI/CD",
            technique: "Hardcoded AWS Access Keys",
            mitre: "T1552.001",
            detection: "Secret scanning + Git hooks",
            mitigation: "Key rotation + AWS Secrets Manager"
        },
        {
            name: "Enumeración de permisos IAM",
            technique: "IAM Permission Discovery",
            mitre: "T1087",
            detection: "CloudTrail List* anomalous calls",
            mitigation: "IAM Access Analyzer + alertas"
        },
        {
            name: "Acceso no autorizado a S3",
            technique: "Data from Cloud Storage",
            mitre: "T1530",
            detection: "S3 Access Logs + GuardDuty",
            mitigation: "Bucket policies + cifrado"
        },
        {
            name: "Persistencia IAM",
            technique: "Create Access Keys",
            mitre: "T1098",
            detection: "CloudTrail CreateAccessKey",
            mitigation: "SCP + MFA obligatorio"
        },
        {
            name: "Exfiltración de datos",
            technique: "Exfiltration over Web Services",
            mitre: "T1048",
            detection: "VPC Traffic anomalies + GuardDuty",
            mitigation: "Egress filtering + detección"
        }
    ]
};
