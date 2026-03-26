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
      <button
        class="theme-toggle"
        @click="themeStore.toggle()"
        :title="isDark ? '切换亮色' : '切换暗色'"
      >
        <span>{{ isDark ? '☀️' : '🌙' }}</span>
      </button>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useThemeStore } from '@/stores/theme'

const route = useRoute()
const themeStore = useThemeStore()
const isDark = computed(() => themeStore.theme === 'dark')
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 200;
  background: var(--bg-nav);
  backdrop-filter: blur(24px);
  border-bottom: 1px solid var(--border-nav);
  height: 56px;
  display: flex;
  align-items: center;
  transition:
    background 0.3s,
    border-color 0.3s;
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
  color: var(--accent);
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
  background: linear-gradient(90deg, var(--accent), var(--accent-pink));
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
  color: var(--text-muted);
  text-decoration: none;
  transition: all 0.2s ease;
  border: 1px solid transparent;
  letter-spacing: 0.3px;
}

.nav-item:hover {
  color: var(--text-primary);
  background: rgba(124, 106, 255, 0.06);
  border-color: var(--border);
}

.nav-item.active {
  color: var(--text-primary);
  background: rgba(124, 106, 255, 0.1);
  border-color: rgba(124, 106, 255, 0.25);
}

.nav-icon {
  font-size: 14px;
  line-height: 1;
}

.theme-toggle {
  margin-left: auto;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.2s;
  flex-shrink: 0;
}

.theme-toggle:hover {
  border-color: var(--accent);
  background: rgba(124, 106, 255, 0.08);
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
