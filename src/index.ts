/**
 * Jehova Components Login
 * Colección de componentes de login y registro reutilizables con Vue 3 + Supabase
 */

export { default as DarkLoginForm } from './components/DarkLoginForm/DarkLoginForm.vue';
export { default as DarkRegisterForm } from './components/DarkRegisterForm/DarkRegisterForm.vue';
export { default as NeoTokyoGrid } from './components/NeoTokyoGrid/NeoTokyoGrid.vue';

// Exportamos también el cliente de Supabase configurado
export { supabase } from './supabase';
