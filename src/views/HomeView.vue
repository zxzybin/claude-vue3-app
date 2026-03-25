<template>
  <div class="page-wrapper">
    <div class="noise-overlay"></div>

    <header>
      <div class="header-inner">
        <div class="eyebrow">● Developer Resources</div>
        <h1>200个免费API接口大全</h1>
        <p class="subtitle">
          精选市面上常用的免费开放接口，涵盖天气、地图、金融、AI等多个领域，助力开发者快速构建应用。
        </p>
        <div class="stats-bar">
          <div class="stat">
            <span class="stat-num">200</span><span class="stat-label">接口数量</span>
          </div>
          <div class="stat">
            <span class="stat-num">15</span><span class="stat-label">分类</span>
          </div>
          <div class="stat">
            <span class="stat-num">100%</span><span class="stat-label">免费可用</span>
          </div>
        </div>
      </div>
    </header>

    <div class="controls">
      <div class="controls-inner">
        <div class="search-wrap">
          <span class="search-icon">🔍</span>
          <input
            type="search"
            v-model="searchQuery"
            placeholder="搜索接口名称或描述…"
            @input="onSearch"
          />
        </div>
        <div class="filters">
          <button
            v-for="cat in categories"
            :key="cat"
            class="filter-btn"
            :class="{ active: currentFilter === cat }"
            @click="setFilter(cat)"
          >
            {{ cat }}
          </button>
        </div>
        <div class="count-badge">
          共 <span>{{ total }}</span> 个
        </div>
      </div>
    </div>

    <main>
      <div class="grid">
        <div v-if="loading" class="no-results">
          <div class="loading-spinner"></div>
          <p style="margin-top: 16px">加载中…</p>
        </div>
        <template v-else-if="apiList.length === 0">
          <div class="no-results">
            <div class="big">🔍</div>
            <p>没有找到匹配的接口</p>
          </div>
        </template>
        <template v-else>
          <div
            v-for="(api, i) in apiList"
            :key="api.id"
            class="card"
            :style="{ animationDelay: Math.min(i * 0.02, 0.6) + 's' }"
            @click="openUrl(api.url)"
          >
            <div class="card-header">
              <div class="card-icon">{{ api.icon }}</div>
              <div>
                <div class="card-title">{{ api.name }}</div>
                <div class="card-en">{{ api.en }}</div>
              </div>
              <span class="card-num">#{{ String(api.id).padStart(3, '0') }}</span>
            </div>
            <div class="card-desc">{{ api.desc }}</div>
            <div class="card-footer">
              <span class="tag">{{ api.cat }}</span>
              <span class="tag" :class="api.auth ? 'auth' : 'noauth'">{{
                api.auth ? '需要Key' : '无需认证'
              }}</span>
              <span v-if="api.cors" class="tag cors">CORS✓</span>
              <div class="dot"></div>
            </div>
          </div>
        </template>
      </div>

      <div class="pagination-wrap">
        <a-pagination
          v-model:current="currentPage"
          :total="total"
          :page-size="pageSize"
          :show-size-changer="false"
          show-quick-jumper
          :show-total="(t: number) => `共 ${t} 个接口`"
          @change="onPageChange"
        />
      </div>
    </main>

    <footer>200个免费API接口大全 · 数据仅供参考，请以各官方文档为准</footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getApiList, getCategories, type ApiItem } from '@/api/apis'

const searchQuery = ref('')
const currentFilter = ref('全部')
const currentPage = ref(1)
const pageSize = 30
const total = ref(0)
const loading = ref(false)
const apiList = ref<ApiItem[]>([])
const categories = ref<string[]>(['全部'])

async function fetchCategories() {
  try {
    const res = await getCategories()
    if (res.code === 200) categories.value = res.data
  } catch (e) {
    console.error('获取分类失败', e)
  }
}

async function fetchApis() {
  loading.value = true
  try {
    const res = await getApiList({
      page: currentPage.value,
      pageSize,
      category: currentFilter.value,
      keyword: searchQuery.value
    })
    if (res.code === 200) {
      apiList.value = res.data.list
      total.value = res.data.total
    }
  } catch (e) {
    console.error('获取API列表失败', e)
  } finally {
    loading.value = false
  }
}

function setFilter(cat: string) {
  currentFilter.value = cat
  currentPage.value = 1
  fetchApis()
}

function onPageChange(page: number) {
  currentPage.value = page
  fetchApis()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

let searchTimer: ReturnType<typeof setTimeout> | null = null
function onSearch() {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    currentPage.value = 1
    fetchApis()
  }, 300)
}

function openUrl(url: string) {
  window.open(url, '_blank')
}

onMounted(() => {
  fetchCategories()
  fetchApis()
})
</script>

<style scoped>
.page-wrapper {
  background: #0a0a0f;
  color: #e8e8f0;
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 14px;
  line-height: 1.6;
  min-height: 100vh;
  position: relative;
}

.noise-overlay {
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
  opacity: 0.4;
}

header {
  position: relative;
  z-index: 1;
  padding: 60px 40px 40px;
  border-bottom: 1px solid #2a2a3d;
  background: linear-gradient(135deg, rgba(124, 106, 255, 0.08) 0%, transparent 60%);
  overflow: hidden;
}

header::after {
  content: 'API';
  position: absolute;
  right: -20px;
  top: -30px;
  font-family: 'Syne', sans-serif;
  font-size: 220px;
  font-weight: 800;
  color: rgba(124, 106, 255, 0.04);
  line-height: 1;
  pointer-events: none;
  letter-spacing: -10px;
}

.header-inner {
  max-width: 1400px;
  margin: 0 auto;
}

.eyebrow {
  font-family: 'Syne', sans-serif;
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: #7c6aff;
  margin-bottom: 16px;
}

h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -2px;
  background: linear-gradient(135deg, #e8e8f0 0%, #7c6aff 60%, #ff6a9e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 16px;
}

.subtitle {
  color: #6b6b88;
  font-size: 15px;
  max-width: 500px;
}

.stats-bar {
  display: flex;
  gap: 40px;
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid #2a2a3d;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-num {
  font-family: 'Syne', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: #7c6aff;
}

.stat-label {
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #6b6b88;
}

.controls {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(10, 10, 15, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid #2a2a3d;
  padding: 16px 40px;
}

.controls-inner {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
  flex: 1;
  min-width: 200px;
  max-width: 360px;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #6b6b88;
  font-size: 14px;
}

input[type='search'] {
  width: 100%;
  background: #12121a;
  border: 1px solid #2a2a3d;
  border-radius: 8px;
  padding: 9px 14px 9px 38px;
  color: #e8e8f0;
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}

input[type='search']::placeholder {
  color: #6b6b88;
}
input[type='search']:focus {
  border-color: #7c6aff;
}

.filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 7px 16px;
  border-radius: 6px;
  border: 1px solid #2a2a3d;
  background: transparent;
  color: #6b6b88;
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  letter-spacing: 0.5px;
}

.filter-btn:hover {
  border-color: #7c6aff;
  color: #7c6aff;
}
.filter-btn.active {
  background: #7c6aff;
  border-color: #7c6aff;
  color: #fff;
}

.count-badge {
  margin-left: auto;
  font-family: 'Syne', sans-serif;
  font-size: 13px;
  color: #6b6b88;
}

.count-badge span {
  color: #7c6aff;
  font-weight: 700;
}

main {
  position: relative;
  z-index: 1;
  max-width: 1400px;
  margin: 0 auto;
  padding: 32px 40px 80px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.card {
  background: #12121a;
  border: 1px solid #2a2a3d;
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  animation: fadeIn 0.4s ease both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #7c6aff, #ff6a9e);
  opacity: 0;
  transition: opacity 0.3s;
  border-radius: 12px;
}

.card:hover {
  border-color: #7c6aff;
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(124, 106, 255, 0.2);
}
.card:hover::before {
  opacity: 0.05;
}

.card-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 12px;
  position: relative;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
  background: #1a1a26;
}

.card-num {
  position: absolute;
  top: 0;
  right: 0;
  font-family: 'Syne', sans-serif;
  font-size: 11px;
  font-weight: 700;
  color: #6b6b88;
  letter-spacing: 1px;
}

.card-title {
  font-family: 'Syne', sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: #e8e8f0;
  line-height: 1.3;
  margin-bottom: 2px;
}

.card-en {
  font-size: 11px;
  color: #6b6b88;
  letter-spacing: 0.5px;
}

.card-desc {
  font-size: 13px;
  color: #9999b8;
  line-height: 1.6;
  margin-bottom: 14px;
  position: relative;
}

.card-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  position: relative;
}

.tag {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.5px;
  background: rgba(124, 106, 255, 0.12);
  color: #7c6aff;
  border: 1px solid rgba(124, 106, 255, 0.2);
}

.tag.auth {
  background: rgba(255, 106, 158, 0.08);
  color: #ff6a9e;
  border-color: rgba(255, 106, 158, 0.2);
}
.tag.noauth {
  background: rgba(106, 255, 158, 0.08);
  color: #6aff9e;
  border-color: rgba(106, 255, 158, 0.2);
}
.tag.cors {
  background: rgba(255, 200, 106, 0.08);
  color: #ffc86a;
  border-color: rgba(255, 200, 106, 0.2);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #6afff0;
  margin-left: auto;
  box-shadow: 0 0 6px #6afff0;
}

.no-results {
  grid-column: 1/-1;
  text-align: center;
  padding: 80px 40px;
  color: #6b6b88;
}

.no-results .big {
  font-family: 'Syne', sans-serif;
  font-size: 48px;
  margin-bottom: 12px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #2a2a3d;
  border-top-color: #7c6aff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: 48px;
}

:deep(.ant-pagination) {
  font-family: 'Noto Sans SC', sans-serif;
}
:deep(.ant-pagination .ant-pagination-item) {
  background: #12121a;
  border-color: #2a2a3d;
}
:deep(.ant-pagination .ant-pagination-item a) {
  color: #9999b8;
}
:deep(.ant-pagination .ant-pagination-item:hover),
:deep(.ant-pagination .ant-pagination-item-active) {
  border-color: #7c6aff !important;
}
:deep(.ant-pagination .ant-pagination-item-active a),
:deep(.ant-pagination .ant-pagination-item:hover a) {
  color: #7c6aff;
}
:deep(.ant-pagination .ant-pagination-prev button),
:deep(.ant-pagination .ant-pagination-next button) {
  background: #12121a;
  border-color: #2a2a3d;
  color: #9999b8;
}
:deep(.ant-pagination .ant-pagination-prev:hover button),
:deep(.ant-pagination .ant-pagination-next:hover button) {
  border-color: #7c6aff;
  color: #7c6aff;
}
:deep(
  .ant-pagination
    .ant-pagination-jump-prev
    .ant-pagination-item-container
    .ant-pagination-item-ellipsis
),
:deep(
  .ant-pagination
    .ant-pagination-jump-next
    .ant-pagination-item-container
    .ant-pagination-item-ellipsis
) {
  color: #6b6b88;
}
:deep(.ant-pagination .ant-pagination-jump-prev:hover .ant-pagination-item-link-icon),
:deep(.ant-pagination .ant-pagination-jump-next:hover .ant-pagination-item-link-icon) {
  color: #7c6aff;
}
:deep(.ant-pagination .ant-pagination-options .ant-select-selector) {
  background: #12121a !important;
  border-color: #2a2a3d !important;
  color: #9999b8;
}
:deep(.ant-pagination .ant-pagination-options-quick-jumper) {
  color: #6b6b88;
}
:deep(.ant-pagination .ant-pagination-options-quick-jumper input) {
  background: #12121a;
  border-color: #2a2a3d;
  color: #e8e8f0;
}
:deep(.ant-pagination .ant-pagination-total-text) {
  color: #6b6b88;
}

/* antd spin 暗色适配 */
:deep(.ant-spin-dot-item) {
  background-color: #7c6aff;
}

footer {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 32px;
  border-top: 1px solid #2a2a3d;
  color: #6b6b88;
  font-size: 12px;
  letter-spacing: 1px;
}

@media (max-width: 600px) {
  header,
  .controls,
  main {
    padding-left: 16px;
    padding-right: 16px;
  }
  .grid {
    grid-template-columns: 1fr;
  }
  .stats-bar {
    gap: 24px;
  }
}
</style>
