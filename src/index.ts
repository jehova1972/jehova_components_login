/**
 * Jehova Components Login
 * Librería reutilizable de componentes de autenticación con Vue 3 + Supabase
 * 
 * Uso en proyectos futuros:
 * import { DarkLoginForm, DarkRegisterForm, NeoTokyoGrid, supabase } from 'jehova-components-login';
 */

// Exportar componentes
export { default as DarkLoginForm } from './components/DarkLoginForm/DarkLoginForm.vue';
export { default as DarkRegisterForm } from './components/DarkRegisterForm/DarkRegisterForm.vue';
export { default as NeoTokyoGrid } from './components/NeoTokyoGrid/NeoTokyoGrid.vue';

// Exportar cliente de Supabase (configurado para ser lazy-loaded)
export { supabase } from './supabase';
