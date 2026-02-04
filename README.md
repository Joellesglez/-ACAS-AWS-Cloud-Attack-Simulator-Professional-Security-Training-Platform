# ACAS-AWS-Cloud-Attack-Simulator-Professional-Security-Training-Platform
Plataforma Profesional de Entrenamiento en Ciberseguridad para AWS

## 🎯 Descripción

**ACAS (AWS Cloud Attack Simulator)** es una plataforma interactiva de ciberseguridad diseñada para mostrar de manera simple varias técnicas reales de ataque y defensa en entornos AWS. A diferencia de simuladores simples, ACAS requiere **conocimientos reales de seguridad** para explotar vulnerabilidades e implementar defensas efectivas.

### ¿Por qué ACAS?

- ✅ **Realismo**: Simula ataques y defensas reales con credenciales, políticas IAM y configuraciones auténticas
- ✅ **Educativo**: Tutorial interactivo de 8 pasos para principiantes
- ✅ **Gamificado**: 10 logros desbloqueables con sistema de puntos
- ✅ **Profesional**: Interfaz moderna con terminales duales, visualización de red y métricas en tiempo real
- ✅ **Completo**: Cubre IAM, S3, EC2, Lambda, CloudTrail y GuardDuty



<img width="853" height="427" alt="image" src="https://github.com/user-attachments/assets/dc167a1a-1a8c-4861-9768-d2128a53d0f4" />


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


<img width="871" height="591" alt="image" src="https://github.com/user-attachments/assets/deef94fb-f914-4bbb-aedc-992f16e1a682" />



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


<img width="922" height="590" alt="image" src="https://github.com/user-attachments/assets/be6c4985-d6a3-41fd-b884-9956f4c43986" />



### 🎮 Gamificación

- **Tutorial Interactivo**: 8 pasos guiados con spotlight visual
- **Efectos de Sonido**: Feedback auditivo para todas las acciones
- **10 Logros**: Desde "Primer Escaneo" hasta "Defensa Perfecta"
- **Sistema de Puntos**: Tracking de progreso con persistencia
- **Notificaciones Animadas**: Celebración de logros desbloqueados


<img width="894" height="584" alt="image" src="https://github.com/user-attachments/assets/83b890c5-1045-4232-afbf-edde373d3c61" />


### 🎨 Interfaz Profesional

- **Terminales Duales**: Red Team y Blue Team con syntax highlighting
- **Visualización de Red**: Topología AWS animada con rutas de ataque
- **Dashboard de Métricas**: Puntuación de seguridad, amenazas activas, recursos comprometidos
- **Timeline de Eventos**: Registro cronológico completo
- **Tema Cybersecurity**: Dark mode con efectos de glow y animaciones suaves

### Resumen Visual 
- **Estructura del Proyecto (N8N)**
╔═══════════════════════════════════════════════════════════════╗
║            AWS-ANTIGRAVITYCLOUD - Estructura General          ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║  index.html ──▶ engine.js ──▶ components/hover-cards.js      ║
║                    │                    │                     ║
║                    ▼                    ▼                     ║
║              core/ ◀──────────────── 9 CARDS                 ║
║              scenarios/                                       ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝

- **Arquitectura del Componente**

┌─────────────────────────────────────────────────────────────┐
│              HOVER CARDS COMPONENT (N8N)               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  HoverCards Class ──▶ createCards() ──▶ createCard()       │
│        │               │                   │                │
│        ▼               ▼                   ▼                │
│  init()         defaultCards        9 DOM Elements          │
│  addCard()      createCardsArray    (grid layout)           │
│  removeCard()                        │                      │
│  updateCard()                        ▼                      │
│  setCards()                     ┌─────────┐                 │
│                                  │  CARDS  │                │
│                                  │🔓🔑🔥📦 │              │
│                                  │🌐🛡️📊☁️ │              │
│                                  └─────────┘                │
│                                                             │
└─────────────────────────────────────────────────────────────┘
### Tarjetas Incluidas

#	Tarjeta	Icono	Variante	Efecto
1	Privilege Escalation	🔓	danger	glitch
2	Network Pivot	🌐	warning	normal
3	S3 Bucket Exposure	📦	danger	normal
4	Credential Harvesting	🔑	danger	glitch
5	Defense Mechanism	🛡️	success	normal
6	Security Posture	📊	primary	normal
7	Container Escape	🐳	danger	glitch
8	Cloud Trail Logs	☁️	primary	normal
9	Lambda Backdoor	🔥	danger	normal


<img width="404" height="327" alt="image" src="https://github.com/user-attachments/assets/f210f5b9-36b5-4f86-ad72-c10f3389f63f" />







Efectos CSS por Capas
.hover-card
 ├── :before ──▶ Barra de borde (gradient animado)
 ├── .icon ────▶ Scale + Rotate
 ├── .title ───▶ Color change
 ├── .content ──▶ Max-height expand
 ├── .details ──▶ Staggered reveal
 ├── .tags ─────▶ Slide in
 └── ::after ──▶ Pulse ring (ripple)
Timeline de Animación
0ms   ████████░░░░░░░░░░░░░░  Card lift + border expand
100ms ░░░░░░░░███████░░░░░░░░░  Icon scale + title color
400ms ░░░░░░░░░░░░░░░███████░░  Content expand + stats reveal
600ms ░░░░░░░░░░░░░░░░░░░░░░░░█  Pulse ring effect



## 🚀 Cómo Usar las Nuevas Características

### Primera Vez:
1. Abre `index.html`
2. El tutorial se inicia automáticamente
3. Sigue los 8 pasos guiados
4. Comienza a jugar

### Logros:
1. Ejecuta comandos en los terminales
2. Observa notificaciones de logros
3. Click en 🏆 para ver progreso completo
4. Desbloquea todos los 10 logros

### Sonido:
1. Los sonidos se reproducen automáticamente
2. Click en 🔊 para mutear/desmutear
3. Disfruta del feedback auditivo

### Tutorial:
1. Click en ❓ en cualquier momento
2. Repasa los conceptos básicos
3. Aprende a usar cada componente


## Este repositorio está creado única y exclusivamente para entornos digitales de aprendizaje. ###
                    JSGO 2026
