# Proyecta

Herramienta para preparar proyectos de Tecnología a partir de una conversación: en fases posteriores se añadirán materiales, presupuestos y vistas por piezas.

Este repositorio es independiente del portfolio. `main` conserva la base React/Vite, la configuración, la tipografía y los recursos de identidad. La primera interfaz se está desarrollando en **`feat/interfaz-chat`**, creada desde esta rama.

## Probar la primera interfaz

```powershell
git clone https://github.com/martiinfiierro2/Proyecta.git
cd Proyecta
git switch feat/interfaz-chat
npm ci
npm start
```

Abre http://localhost:5175. Requisitos: Node 22.12 o posterior y npm. No hay base de datos, backend ni claves de API en esta primera fase.

La rama de interfaz incluye el chat, las notas de voz, las capturas y la documentación de organización y verificación. Se revisa cada bloque antes de integrarlo en `main`; los siguientes se desarrollarán en ramas `feat/nombre-del-apartado`.

## Base técnica

React, JavaScript con módulos ES, Vite, CSS por capas y ESLint. Fuentes locales DM Sans con licencia OFL. Logos editables en `public/identidad/`.
