<script setup lang="ts">
import NeoTokyoGrid from './components/NeoTokyoGrid/NeoTokyoGrid.vue';
import DarkLoginForm from './components/DarkLoginForm/DarkLoginForm.vue';

const handleLogin = (data: any) => {
  console.log('Datos del formulario recibidos:', data);
  alert(`Intentando login con: ${data.email}`);
};

const handleSocial = (provider: string) => {
  console.log(`Login social con: ${provider}`);
};
</script>

<template>
  <!-- El fondo siempre está detrás -->
  <NeoTokyoGrid />
  
  <!-- El contenido principal encima -->
  <div class="content-container">
    <DarkLoginForm 
      @submit="handleLogin" 
      @social-login="handleSocial"
      @forgot-password="console.log('Recuperar password')"
      @sign-up="console.log('Ir a registro')"
    />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

.content-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  z-index: 1;
}
</style>