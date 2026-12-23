# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

---

## Guía de Despliegue, SSH y Compilación Multi-Proyecto

### 1. Configuración SSH local (`jehova1972`)
Este repositorio utiliza la llave personal `~/.ssh/id_ed25519_jehova1972` (evitando conflictos con Deploy Keys de otros repositorios):
```bash
git config core.sshCommand "ssh -i ~/.ssh/id_ed25519_jehova1972 -o IdentitiesOnly=yes"
```

### 2. Compilación como Widget hacia Flask (`IDE Dashboard Groq`)
Las credenciales de Supabase para el dashboard se almacenan en `.env.groq` (ignorado por Git):
```env
VITE_SUPABASE_URL=https://supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_...
```

Para generar el bundle (`login-widget.js` + `login-widget.css`) directamente dentro de `static/login` del proyecto Flask:
```bash
npx vite build --mode groq
```
