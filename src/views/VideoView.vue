<template>
  <div class="page-wrapper">
    <div class="noise-overlay"></div>

    <header>
      <div class="header-inner">
        <div class="eyebrow">● Video Resources</div>
        <h1>全球视频平台大全</h1>
        <div class="subtitle-stats-row">
          <p class="subtitle">
            精选全球知名视频平台，涵盖综合、短视频、动漫、教育、直播等多个领域，一站式发现优质视频内容。
          </p>
          <div class="stats-bar">
            <div class="stat">
              <span class="stat-num">{{ totalSites }}</span
              ><span class="stat-label">平台数量</span>
            </div>
            <div class="stat">
              <span class="stat-num">{{ categories.length - 1 }}</span
              ><span class="stat-label">分类</span>
            </div>
            <div class="stat">
              <span class="stat-num">🌐</span><span class="stat-label">全球覆盖</span>
            </div>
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
            placeholder="搜索平台名称或描述…"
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
          共 <span>{{ filteredTotal }}</span> 个
        </div>
      </div>
    </div>

    <main>
      <div class="grid">
        <div v-if="loading" class="no-results">
          <div class="loading-spinner"></div>
          <p style="margin-top: 16px">加载中…</p>
        </div>
        <template v-else-if="videoList.length === 0">
          <div class="no-results">
            <div class="big">🎬</div>
            <p>没有找到匹配的平台</p>
          </div>
        </template>
        <template v-else>
          <div
            v-for="(site, i) in videoList"
            :key="site.id"
            class="card"
            :style="{ animationDelay: Math.min(i * 0.02, 0.6) + 's' }"
            @click="openUrl(site.url)"
          >
            <div class="card-header">
              <div class="card-icon">{{ site.icon }}</div>
              <div>
                <div class="card-title">{{ site.name }}</div>
                <div class="card-en">{{ site.en }}</div>
              </div>
              <span class="card-num">#{{ String(site.id).padStart(3, '0') }}</span>
            </div>
            <div class="card-desc">{{ site.desc }}</div>
            <div class="card-footer">
              <span class="tag">{{ site.cat }}</span>
              <span class="tag region" :class="site.region === '国内' ? 'cn' : 'global'">
                {{ site.region === '国内' ? '🇨🇳 国内' : '🌐 海外' }}
              </span>
              <div class="dot"></div>
            </div>
          </div>
        </template>
      </div>

      <div class="pagination-wrap">
        <a-pagination
          v-model:current="currentPage"
          :total="filteredTotal"
          :page-size="pageSize"
          :show-size-changer="false"
          :show-total="(t: number) => `共 ${t} 个平台`"
          @change="onPageChange"
        />
      </div>
    </main>

    <footer>全球视频平台大全 · 数据仅供参考，请以各官方网站为准</footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getVideoList, getVideoCategories, type VideoSite } from '@/api/videos'

const searchQuery = ref('')
const currentFilter = ref('全部')
const currentPage = ref(1)
const pageSize = 30
const filteredTotal = ref(0)
const totalSites = ref(0)
const loading = ref(false)
const videoList = ref<VideoSite[]>([])
const categories = ref<string[]>(['全部'])

async function fetchCategories() {
  try {
    const res = await getVideoCategories()
    if (res.code === 200) categories.value = res.data
  } catch (e) {
    console.error('获取分类失败', e)
  }
}

async function fetchVideos() {
  loading.value = true
  try {
    const res = await getVideoList({
      page: currentPage.value,
      pageSize,
      category: currentFilter.value,
      keyword: searchQuery.value
    })
    if (res.code === 200) {
      videoList.value = res.data.list
      filteredTotal.value = res.data.total
      // 首次加载时记录总条数（无筛选状态）
      if (currentFilter.value === '全部' && !searchQuery.value) {
        totalSites.value = res.data.total
      }
    }
  } catch (e) {
    console.error('获取视频平台列表失败', e)
  } finally {
    loading.value = false
  }
}

function setFilter(cat: string) {
  currentFilter.value = cat
  currentPage.value = 1
  fetchVideos()
}

function onPageChange(page: number) {
  currentPage.value = page
  fetchVideos()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

let searchTimer: ReturnType<typeof setTimeout> | null = null
function onSearch() {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    currentPage.value = 1
    fetchVideos()
  }, 300)
}

function openUrl(url: string) {
  window.open(url, '_blank')
}

onMounted(() => {
  fetchCategories()
  fetchVideos()
})
</script>

<style scoped>
.page-wrapper {
  background: var(--bg-base);
  color: var(--text-primary);
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 14px;
  line-height: 1.6;
  min-height: 100vh;
  position: relative;
  transition:
    background 0.3s,
    color 0.3s;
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
  border-bottom: 1px solid var(--border);
  background: linear-gradient(135deg, rgba(255, 80, 80, 0.08) 0%, transparent 60%);
  overflow: hidden;
}

header::after {
  content: 'VIDEO';
  position: absolute;
  right: -20px;
  top: -30px;
  font-family: 'Syne', sans-serif;
  font-size: 180px;
  font-weight: 800;
  color: rgba(255, 80, 80, 0.04);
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
  color: var(--accent-video);
  margin-bottom: 16px;
}

h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -2px;
  background: linear-gradient(
    135deg,
    var(--text-primary) 0%,
    var(--accent-video) 60%,
    var(--accent-video-2) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 16px;
}

.subtitle-stats-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid var(--border);
}

.subtitle {
  color: var(--text-muted);
  font-size: 15px;
  max-width: 500px;
  flex: 1;
  margin: 0;
}

.stats-bar {
  display: flex;
  gap: 40px;
  flex-shrink: 0;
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
  color: var(--accent-video);
}
.stat-label {
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--text-muted);
}

.controls {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg-controls);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  padding: 16px 40px;
  transition:
    background 0.3s,
    border-color 0.3s;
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
  color: var(--text-muted);
  font-size: 14px;
}

input[type='search'] {
  width: 100%;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 9px 14px 9px 38px;
  color: var(--text-primary);
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}

input[type='search']::placeholder {
  color: var(--text-muted);
}
input[type='search']:focus {
  border-color: var(--accent-video);
}

.filters {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 7px 16px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-muted);
  font-family: 'Noto Sans SC', sans-serif;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  letter-spacing: 0.5px;
}

.filter-btn:hover {
  border-color: var(--accent-video);
  color: var(--accent-video);
}
.filter-btn.active {
  background: var(--accent-video);
  border-color: var(--accent-video);
  color: #fff;
}

.count-badge {
  margin-left: auto;
  font-family: 'Syne', sans-serif;
  font-size: 13px;
  color: var(--text-muted);
}
.count-badge span {
  color: var(--accent-video);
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
  background: var(--bg-card);
  border: 1px solid var(--border);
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
  background: linear-gradient(135deg, #ff5050, #ff9a3c);
  opacity: 0;
  transition: opacity 0.3s;
  border-radius: 12px;
}

.card:hover {
  border-color: var(--accent-video);
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(255, 80, 80, 0.2);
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
  background: var(--bg-base);
}

.card-num {
  position: absolute;
  top: 0;
  right: 0;
  font-family: 'Syne', sans-serif;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 1px;
}

.card-title {
  font-family: 'Syne', sans-serif;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
  margin-bottom: 2px;
}

.card-en {
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.5px;
}

.card-desc {
  font-size: 13px;
  color: var(--text-secondary);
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
  background: rgba(255, 80, 80, 0.1);
  color: var(--accent-video);
  border: 1px solid rgba(255, 80, 80, 0.2);
}

.tag.region.cn {
  background: rgba(255, 200, 50, 0.08);
  color: #ffc832;
  border-color: rgba(255, 200, 50, 0.2);
}
.tag.region.global {
  background: rgba(80, 200, 255, 0.08);
  color: #50c8ff;
  border-color: rgba(80, 200, 255, 0.2);
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-video-2);
  margin-left: auto;
  box-shadow: 0 0 6px var(--accent-video-2);
}

.no-results {
  grid-column: 1/-1;
  text-align: center;
  padding: 80px 40px;
  color: var(--text-muted);
}
.no-results .big {
  font-size: 48px;
  margin-bottom: 12px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border);
  border-top-color: var(--accent-video);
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
  background: var(--bg-card);
  border-color: var(--border);
}
:deep(.ant-pagination .ant-pagination-item a) {
  color: var(--text-secondary);
}
:deep(.ant-pagination .ant-pagination-item:hover),
:deep(.ant-pagination .ant-pagination-item-active) {
  border-color: var(--accent-video) !important;
}
:deep(.ant-pagination .ant-pagination-item-active a),
:deep(.ant-pagination .ant-pagination-item:hover a) {
  color: var(--accent-video);
}
:deep(.ant-pagination .ant-pagination-prev button),
:deep(.ant-pagination .ant-pagination-next button) {
  background: var(--bg-card);
  border-color: var(--border);
  color: var(--text-secondary);
}
:deep(.ant-pagination .ant-pagination-prev:hover button),
:deep(.ant-pagination .ant-pagination-next:hover button) {
  border-color: var(--accent-video);
  color: var(--accent-video);
}
:deep(.ant-pagination .ant-pagination-options-quick-jumper) {
  color: var(--text-muted);
}
:deep(.ant-pagination .ant-pagination-options-quick-jumper input) {
  background: var(--bg-card);
  border-color: var(--border);
  color: var(--text-primary);
}
:deep(.ant-pagination .ant-pagination-total-text) {
  color: var(--text-muted);
}

footer {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 32px;
  border-top: 1px solid var(--border);
  color: var(--text-muted);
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
