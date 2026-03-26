<template>
  <a-config-provider :locale="zhCN">
    <NavBar />
    <RouterView />
  </a-config-provider>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
</script>
