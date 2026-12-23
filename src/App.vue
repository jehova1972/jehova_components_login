<script setup lang="ts">
import { ref } from 'vue';
import NeoTokyoGrid from './components/NeoTokyoGrid/NeoTokyoGrid.vue';
import DarkLoginForm from './components/DarkLoginForm/DarkLoginForm.vue';
import { supabase } from './supabase';

const errorMsg = ref('');

const handleLogin = async (data: { email: string; password: string }) => {
  errorMsg.value = '';
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email: data.email,
    password: data.password,
  });

  if (error || !authData.session) {
    errorMsg.value = error?.message || 'Credenciales inválidas.';
    return;
  }
  const res = await fetch('/auth/callback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ access_token: authData.session.access_token }),
  });

  if (res.ok) {
    window.location.href = '/';
  } else {
    errorMsg.value = 'Error validando sesión en el servidor.';
  }
};
</script>

<template>
  <NeoTokyoGrid />
  <div class="content-container">
    <div class="login-wrapper">
      <div v-if="errorMsg" class="auth-banner-error">{{ errorMsg }}</div>
      <DarkLoginForm @submit="handleLogin" />
    </div>
  </div>
</template>

<style>
* { box-sizing: border-box; }
body { margin: 0; padding: 0; overflow-x: hidden; background: #0d0d12; }
.content-container {
  position: relative; display: flex; justify-content: center;
  align-items: center; min-height: 100vh; padding: 20px; z-index: 1;
}
.login-wrapper {
  display: flex; flex-direction: column; align-items: center; gap: 12px; width: 100%;
}
.auth-banner-error {
  background: rgba(239, 68, 68, 0.18); border: 1px solid #ef4444; color: #fca5a5;
  padding: 10px 16px; border-radius: 8px; max-width: 400px; width: 100%; text-align: center;
}
</style>
