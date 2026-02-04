# ACAS - AWS Cloud Attack Simulator

<div align="center">

![ACAS Logo](https://img.shields.io/badge/ACAS-AWS%20Security%20Training-06b6d4?style=for-the-badge&logo=amazon-aws&logoColor=white)

**Plataforma Profesional de Entrenamiento en Ciberseguridad para AWS**

[![License](https://img.shields.io/badge/license-Educational-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-2.0-success.svg)](https://github.com/yourusername/acas)
[![Status](https://img.shields.io/badge/status-Production%20Ready-brightgreen.svg)](https://github.com/yourusername/acas)

[Características](#-características) •
[Demo](#-demo) •
[Instalación](#-instalación) •
[Uso](#-uso) •
[Arquitectura](#-arquitectura) •
[Contribuir](#-contribuir)

</div>

---

## 📋 Tabla de Contenidos

- [Descripción](#-descripción)
- [Características](#-características)
- [Demo](#-demo)
- [Instalación](#-instalación)
- [Uso Rápido](#-uso-rápido)
- [Arquitectura](#-arquitectura)
- [Componentes](#-componentes)
- [Escenarios de Ataque](#-escenarios-de-ataque)
- [Defensas Disponibles](#️-defensas-disponibles)
- [Sistema de Logros](#-sistema-de-logros)
- [Roadmap](#-roadmap)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

---

## 🎯 Descripción

**ACAS (AWS Cloud Attack Simulator)** es una plataforma interactiva de entrenamiento en ciberseguridad diseñada para enseñar técnicas reales de ataque y defensa en entornos AWS. A diferencia de simuladores simples, ACAS requiere **conocimientos reales de seguridad** para explotar vulnerabilidades e implementar defensas efectivas.

### ¿Por qué ACAS?

- ✅ **Realismo**: Simula ataques y defensas reales de AWS con credenciales, políticas IAM y configuraciones auténticas
- ✅ **Educativo**: Tutorial interactivo de 8 pasos para principiantes
- ✅ **Gamificado**: 10 logros desbloqueables con sistema de puntos
- ✅ **Profesional**: Interfaz moderna con terminales duales, visualización de red y métricas en tiempo real
- ✅ **Completo**: Cubre IAM, S3, EC2, Lambda, CloudTrail y GuardDuty

---

## ✨ Características

### 🔴 Red Team (Atacantes)

| Característica | Descripción |
|----------------|-------------|
| **Credential Theft** | Escaneo de repositorios Git para credenciales AWS expuestas |
| **IAM Enumeration** | Descubrimiento de permisos y políticas IAM |
| **S3 Exploitation** | Acceso a buckets mal configurados y exfiltración de datos |
| **Lambda Backdoors** | Despliegue de funciones maliciosas para persistencia |
| **Privilege Escalation** | Creación de access keys no autorizadas |
| **EC2 Compromise** | Explotación de instancias con SSH expuesto |

### 🔵 Blue Team (Defensores)

| Característica | Descripción |
|----------------|-------------|
| **Credential Rotation** | Rotación de credenciales comprometidas |
| **MFA Enforcement** | Habilitación de autenticación multifactor |
| **Least Privilege** | Aplicación de políticas IAM restrictivas |
| **S3 Hardening** | Bloqueo de acceso público y habilitación de cifrado |
| **Network Security** | Restricción de security groups |
| **Threat Detection** | Análisis de CloudTrail y GuardDuty |
| **Incident Response** | Respuesta automatizada a incidentes |

### 🎮 Gamificación

- **Tutorial Interactivo**: 8 pasos guiados con spotlight visual
- **Efectos de Sonido**: Feedback auditivo para todas las acciones
- **10 Logros**: Desde "Primer Escaneo" hasta "Defensa Perfecta"
- **Sistema de Puntos**: Tracking de progreso con persistencia
- **Notificaciones Animadas**: Celebración de logros desbloqueados

### 🎨 Interfaz Profesional

- **Terminales Duales**: Red Team y Blue Team con syntax highlighting
- **Visualización de Red**: Topología AWS animada con rutas de ataque
- **Dashboard de Métricas**: Puntuación de seguridad, amenazas activas, recursos comprometidos
- **Timeline de Eventos**: Registro cronológico completo
- **Tema Cybersecurity**: Dark mode con efectos de glow y animaciones suaves

---

## 🎬 Demo

### Interfaz Principal

![Main Interface](docs/screenshots/main-interface.png)
*Vista completa de la interfaz con terminales duales, visualización de red y métricas*

### Tutorial Interactivo

![Tutorial System](docs/screenshots/tutorial.png)
*Sistema de tutorial con 8 pasos guiados y spotlight visual*

### Ataque en Acción

![Attack Demo](docs/screenshots/attack-demo.png)
*Ejecución de ataque con visualización de ruta en tiempo real*

### Sistema de Logros

![Achievements](docs/screenshots/achievements.png)
*Panel de logros con progreso y notificaciones animadas*

### Visualización de Red

![Network Topology](docs/screenshots/network-viz.png)
*Topología AWS con nodos comprometidos y rutas de ataque*

---

## 🚀 Instalación

### Requisitos

- Navegador moderno (Chrome, Firefox, Edge, Safari)
- JavaScript habilitado
- Resolución mínima: 1280x720 (recomendado: 1920x1080)

### Opción 1: Descarga Directa

```bash
# Clonar el repositorio
git clone https://github.com/yourusername/acas.git

# Navegar al directorio
cd acas

# Abrir index.html en tu navegador
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

### Opción 2: Servidor Local (Recomendado)

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js
npx http-server

# Abrir en navegador
http://localhost:8000
```

---

## 📖 Uso Rápido

### 1. Primer Inicio

Al abrir la aplicación por primera vez, el **tutorial interactivo** se iniciará automáticamente:

1. Sigue los 8 pasos guiados
2. Aprende sobre cada componente
3. Familiarízate con la interfaz

### 2. Cargar Escenario

Click en **"🎯 Load Scenario"** para cargar el escenario predefinido:

- **Escenario**: CI/CD Credential Compromise
- **Objetivo Red Team**: Exfiltrar datos sensibles
- **Objetivo Blue Team**: Detectar y detener el ataque

### 3. Ejecutar Ataque (Red Team)

En el **Terminal Rojo** (izquierda):

```bash
# 1. Escanear repositorio Git
scan-git

# 2. Enumerar permisos IAM
enum-iam

# 3. Listar buckets S3
enum-s3

# 4. Acceder a bucket vulnerable
access-s3 company-backups

# 5. Exfiltrar datos
exfil company-backups database-backup-2024.sql
```

### 4. Defender (Blue Team)

En el **Terminal Azul** (derecha):

```bash
# 1. Analizar logs de CloudTrail
analyze-cloudtrail

# 2. Revisar hallazgos de GuardDuty
review-guardduty

# 3. Rotar credenciales comprometidas
rotate-creds ci-cd-user

# 4. Bloquear acceso público a S3
block-s3-public company-backups

# 5. Habilitar cifrado
encrypt-s3 company-backups
```

### 5. Ver Logros

Click en **🏆** (esquina inferior derecha) para ver tu progreso:

- Logros desbloqueados
- Puntos acumulados
- Porcentaje de completación

---

## 🏗️ Arquitectura

### Estructura del Proyecto

```
AWS-ANTIGRAVITYCLOUD/
├── index.html                  # Punto de entrada
├── styles.css                  # Estilos globales (1,100+ líneas)
├── engine.js                   # Motor principal (500+ líneas)
├── core/
│   ├── aws-environment.js      # Simulación de servicios AWS
│   ├── exploit-engine.js       # Motor de ataques
│   └── defense-engine.js       # Motor de defensas
├── components/
│   ├── terminal.js             # Emulador de terminal
│   ├── network-viz.js          # Visualización de red
│   ├── metrics-dashboard.js    # Dashboard de métricas
│   └── enhancements.js         # Tutorial, sonidos, logros
├── docs/
│   └── screenshots/            # Capturas de pantalla
├── readme.md                   # Este archivo
└── MEJORAS.md                  # Documentación de mejoras

Total: ~4,500 líneas de código
```

### Flujo de Datos

```
┌─────────────┐
│ index.html  │
└──────┬──────┘
       │
       ├──▶ engine.js ──────┬──▶ awsEnv (Estado AWS)
       │                    ├──▶ exploitEngine (Ataques)
       │                    └──▶ defenseEngine (Defensas)
       │
       ├──▶ Terminal ───────▶ Eventos (exploit/defense)
       │
       ├──▶ NetworkViz ─────▶ Canvas (Visualización)
       │
       ├──▶ MetricsDash ────▶ Métricas en tiempo real
       │
       └──▶ Enhancements ───┬──▶ Tutorial
                            ├──▶ Sonidos
                            └──▶ Logros
```

---

## 🧩 Componentes

### 1. AWS Environment (`core/aws-environment.js`)

Simula servicios AWS completos:

- **IAM**: 3 usuarios con diferentes niveles de permisos
- **S3**: 3 buckets con configuraciones variadas
- **EC2**: 2 instancias con security groups
- **Lambda**: Funciones con roles de ejecución
- **CloudTrail**: Logging de eventos
- **GuardDuty**: Detección de amenazas
- **VPC**: Topología de red

### 2. Exploit Engine (`core/exploit-engine.js`)

6 vectores de ataque implementados:

```javascript
// Ejemplo: Credential Theft
async scanGitRepository() {
    // Simula búsqueda de credenciales en Git
    // Retorna: { success: true, credentials: {...} }
}
```

### 3. Defense Engine (`core/defense-engine.js`)

Controles de seguridad reales:

```javascript
// Ejemplo: Rotación de Credenciales
rotateCompromisedCredentials(userName) {
    // Invalida credenciales antiguas
    // Genera nuevas access keys
    // Revoca acceso del atacante
}
```

### 4. Terminal (`components/terminal.js`)

Emulador completo con:

- Historial de comandos (↑/↓)
- Autocompletado (Tab)
- Syntax highlighting
- Comandos separados por equipo

### 5. Network Visualization (`components/network-viz.js`)

Canvas interactivo que muestra:

- Topología de servicios AWS
- Estados de nodos (normal, vulnerable, comprometido, seguro)
- Rutas de ataque animadas
- Conexiones entre servicios

### 6. Metrics Dashboard (`components/metrics-dashboard.js`)

Métricas en tiempo real:

- Progreso de ataque (%)
- Puntuación de seguridad (0-100)
- Amenazas activas
- Recursos comprometidos
- Acciones de defensa

### 7. Enhancements (`components/enhancements.js`)

Sistemas de mejora:

- **Tutorial**: 8 pasos interactivos
- **Sonidos**: 6 tipos de efectos
- **Logros**: 10 achievements

---

## 🎯 Escenarios de Ataque

### Escenario 1: CI/CD Credential Compromise

**Objetivo**: Explotar credenciales expuestas en repositorio Git

**Pasos**:
1. Escanear repositorio → Encontrar credenciales AWS
2. Enumerar permisos → Descubrir PowerUserAccess
3. Listar buckets S3 → Identificar buckets vulnerables
4. Acceder a bucket → Encontrar datos sensibles
5. Exfiltrar datos → Completar ataque

**Técnicas MITRE ATT&CK**:
- T1552.001: Unsecured Credentials in Files
- T1087: Account Discovery
- T1530: Data from Cloud Storage Object

### Escenario 2: Lambda Backdoor Persistence

**Objetivo**: Desplegar función maliciosa para acceso persistente

**Pasos**:
1. Obtener credenciales con permisos Lambda
2. Crear función con código backdoor
3. Configurar variables de entorno (C2 server)
4. Establecer trigger automático
5. Mantener acceso persistente

**Técnicas MITRE ATT&CK**:
- T1098: Account Manipulation
- T1546: Event Triggered Execution

---

## 🛡️ Defensas Disponibles

### IAM Security

| Comando | Acción | Puntos |
|---------|--------|--------|
| `rotate-creds [user]` | Rotar credenciales comprometidas | +25 |
| `enable-mfa [user]` | Habilitar MFA | +20 |
| `least-privilege [user]` | Aplicar mínimo privilegio | +30 |

### S3 Security

| Comando | Acción | Puntos |
|---------|--------|--------|
| `block-s3-public [bucket]` | Bloquear acceso público | +25 |
| `encrypt-s3 [bucket]` | Habilitar cifrado | +20 |

### Network Security

| Comando | Acción | Puntos |
|---------|--------|--------|
| `restrict-sg [sg-id]` | Restringir security group | +30 |
| `enable-flow-logs` | Habilitar VPC Flow Logs | +25 |

### Monitoring & Response

| Comando | Acción | Puntos |
|---------|--------|--------|
| `analyze-cloudtrail` | Analizar logs | +20 |
| `review-guardduty` | Revisar hallazgos | +15 |
| `auto-response` | Respuesta automatizada | +10/acción |

---

## 🏆 Sistema de Logros

### Lista Completa de Achievements

| Emoji | Nombre | Descripción | Puntos |
|-------|--------|-------------|--------|
| 🔍 | Primer Escaneo | Ejecuta tu primer comando de reconocimiento | 10 |
| 🔑 | Ladrón de Credenciales | Roba credenciales de AWS exitosamente | 25 |
| 📦 | Violación de S3 | Accede a un bucket S3 mal configurado | 30 |
| 📤 | Exfiltrador | Exfiltra datos sensibles exitosamente | 40 |
| 🎯 | Maestro del Backdoor | Despliega una función Lambda maliciosa | 50 |
| 🛡️ | Defensor | Bloquea tu primer ataque exitosamente | 20 |
| 🚨 | Respondedor de Incidentes | Analiza logs y detecta actividad sospechosa | 35 |
| 🔒 | Fortificador | Implementa 5 controles de seguridad diferentes | 45 |
| 💯 | Defensa Perfecta | Alcanza una puntuación de seguridad de 100 | 100 |
| 🎓 | Graduado | Completa un escenario de ataque completo | 75 |

**Total Posible**: 430 puntos

---

## 🗺️ Roadmap

### v2.1 (Próximo)

- [ ] Niveles de dificultad (Beginner, Intermediate, Advanced)
- [ ] Save/Load de estado de juego
- [ ] Más escenarios (RDS, ECS, CloudFormation)
- [ ] Modo competitivo con leaderboard

### v2.2 (Futuro)

- [ ] Multi-jugador (Red Team vs Blue Team)
- [ ] Integración con AWS real (sandbox)
- [ ] Reportes de seguridad exportables
- [ ] API para integración con LMS

### v3.0 (Visión)

- [ ] Entorno 3D con VR/AR
- [ ] IA como oponente adaptativo
- [ ] Certificaciones oficiales
- [ ] Marketplace de escenarios

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Áreas de Contribución

- 🎨 **UI/UX**: Mejoras visuales y de usabilidad
- 🔐 **Seguridad**: Nuevos vectores de ataque/defensa
- 📚 **Educación**: Tutoriales y documentación
- 🐛 **Bugs**: Reportes y fixes
- 🌍 **i18n**: Traducciones a otros idiomas

---

## 📄 Licencia

Este proyecto es solo para **fines educativos**. No debe usarse para actividades maliciosas o no autorizadas.

```
MIT License

Copyright (c) 2026 ACAS Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## ⚠️ Disclaimer

**IMPORTANTE**: Este simulador es una herramienta educativa que opera completamente en el navegador. No realiza llamadas reales a AWS API ni compromete sistemas reales. Todo el código es de código abierto y puede ser auditado.

**Uso Responsable**: Los conocimientos adquiridos deben usarse únicamente en:
- Entornos de prueba autorizados
- Sistemas propios
- Programas de bug bounty legítimos
- Educación y capacitación profesional

---

## 🙏 Agradecimientos

- Inspirado por técnicas reales de Red Team/Blue Team
- Basado en el framework MITRE ATT&CK
- Diseño influenciado por herramientas profesionales de pentesting
- Comunidad de ciberseguridad por feedback y sugerencias

---

## 📞 Contacto

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Email**: your.email@example.com
- **Twitter**: [@yourhandle](https://twitter.com/yourhandle)

---

<div align="center">

**⭐ Si este proyecto te ayudó, considera darle una estrella ⭐**

Made with ☁️ for the cybersecurity community

[⬆ Volver arriba](#acas---aws-cloud-attack-simulator)

</div>
