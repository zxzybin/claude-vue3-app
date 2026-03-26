<template>
  <nav class="navbar">
    <div class="nav-inner">
      <div class="nav-brand">
        <span class="brand-dot">◆</span>
        <span class="brand-text">DevHub</span>
      </div>
      <div class="nav-links">
        <RouterLink to="/" class="nav-item" :class="{ active: route.path === '/' }">
          <span class="nav-icon">🔌</span>
          <span>API大全</span>
        </RouterLink>
        <RouterLink to="/video" class="nav-item" :class="{ active: route.path === '/video' }">
          <span class="nav-icon">🎬</span>
          <span>视频平台</span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
const route = useRoute()
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 200;
  background: rgba(8, 8, 13, 0.96);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid #1e1e2e;
  height: 56px;
  display: flex;
  align-items: center;
}

.nav-inner {
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  align-items: center;
  gap: 40px;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  flex-shrink: 0;
}

.brand-dot {
  color: #7c6aff;
  font-size: 14px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

.brand-text {
  font-family: 'Syne', sans-serif;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 1px;
  background: linear-gradient(90deg, #7c6aff, #ff6a9e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 16px;
  border-radius: 8px;
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: #6b6b88;
  text-decoration: none;
  transition: all 0.2s ease;
  border: 1px solid transparent;
  letter-spacing: 0.3px;
}

.nav-item:hover {
  color: #c8c8e0;
  background: rgba(255, 255, 255, 0.04);
  border-color: #2a2a3d;
}

.nav-item.active {
  color: #e8e8f0;
  background: rgba(124, 106, 255, 0.1);
  border-color: rgba(124, 106, 255, 0.25);
}

.nav-icon {
  font-size: 14px;
  line-height: 1;
}

@media (max-width: 600px) {
  .nav-inner {
    padding: 0 16px;
    gap: 20px;
  }
  .nav-item span:last-child {
    display: none;
  }
  .nav-item {
    padding: 8px 10px;
  }
}
</style>
