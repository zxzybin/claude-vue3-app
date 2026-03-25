<template>
  <div class="page-wrapper">
    <div class="noise-overlay"></div>

    <header>
      <div class="header-inner">
        <div class="eyebrow">● Developer Resources</div>
        <h1>200个免费API<br />接口大全</h1>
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
          <input type="search" v-model="searchQuery" placeholder="搜索接口名称或描述…" />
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
          共 <span>{{ filteredApis.length }}</span> 个
        </div>
      </div>
    </div>

    <main>
      <div class="grid">
        <div v-if="pagedApis.length === 0" class="no-results">
          <div class="big">🔍</div>
          <p>没有找到匹配的接口</p>
        </div>
        <div
          v-for="(api, i) in pagedApis"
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
      </div>

      <!-- 分页 -->
      <div class="pagination-wrap">
        <a-pagination
          v-model:current="currentPage"
          :total="filteredApis.length"
          :page-size="pageSize"
          :show-size-changer="false"
          show-quick-jumper
          :show-total="(total: number) => `共 ${total} 个接口`"
          @change="onPageChange"
        />
      </div>
    </main>

    <footer>200个免费API接口大全 · 数据仅供参考，请以各官方文档为准</footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Api {
  id: number
  icon: string
  name: string
  en: string
  desc: string
  cat: string
  auth: boolean
  cors: boolean
  url: string
}

const searchQuery = ref('')
const currentFilter = ref('全部')
const currentPage = ref(1)
const pageSize = 20

const categories = [
  '全部',
  '天气/地理',
  '金融/汇率',
  '娱乐/媒体',
  '工具/实用',
  'AI/机器学习',
  '新闻/数据',
  '社交/通信',
  '开发/技术',
  '图片/设计',
  '健康/生活',
  '电商/支付',
  '教育/学术',
  '交通/出行',
  '政务/公开'
]

const apis: Api[] = [
  // ── 天气/地理 ──
  {
    id: 1,
    icon: '🌤️',
    name: 'OpenWeatherMap',
    en: 'openweathermap.org',
    desc: '全球天气数据，支持当前天气、预报、历史数据。免费层每分钟60次调用。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://openweathermap.org/api'
  },
  {
    id: 2,
    icon: '🌍',
    name: 'wttr.in',
    en: 'wttr.in',
    desc: '轻量级天气接口，支持文本和JSON格式，无需注册，直接使用。',
    cat: '天气/地理',
    auth: false,
    cors: true,
    url: 'https://wttr.in'
  },
  {
    id: 3,
    icon: '📍',
    name: '高德地图API',
    en: 'amap.com',
    desc: '国内最常用地图接口，提供地理编码、路线规划、POI搜索等。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://lbs.amap.com'
  },
  {
    id: 4,
    icon: '🗺️',
    name: '百度地图API',
    en: 'map.baidu.com',
    desc: '百度地图开放平台，支持地图展示、定位、路线规划等功能。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://lbsyun.baidu.com'
  },
  {
    id: 5,
    icon: '🌐',
    name: 'IP-API',
    en: 'ip-api.com',
    desc: 'IP地址地理位置查询，返回国家、城市、经纬度等信息，无需Key。',
    cat: '天气/地理',
    auth: false,
    cors: true,
    url: 'http://ip-api.com'
  },
  {
    id: 6,
    icon: '🏙️',
    name: 'ipinfo.io',
    en: 'ipinfo.io',
    desc: 'IP地址详细信息，包含ISP、时区、地理位置，每月5万次免费。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://ipinfo.io'
  },
  {
    id: 7,
    icon: '🌧️',
    name: '和风天气',
    en: 'qweather.com',
    desc: '国内优质天气服务，支持实时天气、15天预报、空气质量等。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://dev.qweather.com'
  },
  {
    id: 8,
    icon: '🗾',
    name: '天地图API',
    en: 'tianditu.gov.cn',
    desc: '国家地理信息公共服务平台，提供地图、地名、路线等服务。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://www.tianditu.gov.cn'
  },
  {
    id: 9,
    icon: '📌',
    name: 'Nominatim',
    en: 'nominatim.org',
    desc: 'OpenStreetMap地理编码服务，地址转坐标/坐标转地址，完全免费。',
    cat: '天气/地理',
    auth: false,
    cors: true,
    url: 'https://nominatim.org'
  },
  {
    id: 94,
    icon: '🌱',
    name: 'OpenAQ',
    en: 'openaq.org',
    desc: '全球空气质量数据平台，实时PM2.5、O3等污染物数据。',
    cat: '天气/地理',
    auth: false,
    cors: true,
    url: 'https://openaq.org/#/api'
  },
  {
    id: 99,
    icon: '🗺️',
    name: 'Geocoding API (Google)',
    en: 'maps.googleapis.com',
    desc: '谷歌地理编码接口，地址转坐标，每月$200免费额度。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://developers.google.com/maps/documentation/geocoding'
  },
  {
    id: 101,
    icon: '🌊',
    name: 'Open-Meteo',
    en: 'open-meteo.com',
    desc: '完全免费的开源天气预报API，无需注册，支持全球位置7天预报。',
    cat: '天气/地理',
    auth: false,
    cors: true,
    url: 'https://open-meteo.com'
  },
  {
    id: 102,
    icon: '🏔️',
    name: 'OpenTopoData',
    en: 'opentopodata.org',
    desc: '开放地形高程数据，输入坐标返回海拔高度，完全免费。',
    cat: '天气/地理',
    auth: false,
    cors: true,
    url: 'https://www.opentopodata.org'
  },
  {
    id: 103,
    icon: '🌏',
    name: 'GeoNames',
    en: 'geonames.org',
    desc: '全球地理数据库，地名、邮编、时区查询，免费注册后使用。',
    cat: '天气/地理',
    auth: true,
    cors: true,
    url: 'https://www.geonames.org/export/web-services.html'
  },
  {
    id: 104,
    icon: '🛰️',
    name: 'NASA EONET',
    en: 'eonet.gsfc.nasa.gov',
    desc: 'NASA地球观测自然事件跟踪，台风、火灾、火山等实时数据。',
    cat: '天气/地理',
    auth: false,
    cors: true,
    url: 'https://eonet.gsfc.nasa.gov/docs/v3'
  },

  // ── 金融/汇率 ──
  {
    id: 10,
    icon: '💱',
    name: 'ExchangeRate-API',
    en: 'exchangerate-api.com',
    desc: '汇率查询接口，支持160+货币，免费层每月1500次请求。',
    cat: '金融/汇率',
    auth: true,
    cors: true,
    url: 'https://www.exchangerate-api.com'
  },
  {
    id: 11,
    icon: '💰',
    name: 'Fixer.io',
    en: 'fixer.io',
    desc: '专业外汇汇率API，实时和历史汇率，免费每月100次。',
    cat: '金融/汇率',
    auth: true,
    cors: true,
    url: 'https://fixer.io'
  },
  {
    id: 12,
    icon: '📈',
    name: 'Alpha Vantage',
    en: 'alphavantage.co',
    desc: '股票、外汇、加密货币数据，免费层每天500次API调用。',
    cat: '金融/汇率',
    auth: true,
    cors: true,
    url: 'https://www.alphavantage.co'
  },
  {
    id: 13,
    icon: '₿',
    name: 'CoinGecko',
    en: 'coingecko.com',
    desc: '加密货币数据接口，价格、市值、交易量等，无需注册可直接使用。',
    cat: '金融/汇率',
    auth: false,
    cors: true,
    url: 'https://www.coingecko.com/api'
  },
  {
    id: 14,
    icon: '🪙',
    name: 'CoinCap',
    en: 'coincap.io',
    desc: '实时加密货币资产和市场数据，WebSocket支持实时推送。',
    cat: '金融/汇率',
    auth: false,
    cors: true,
    url: 'https://coincap.io'
  },
  {
    id: 15,
    icon: '📊',
    name: 'Polygon.io',
    en: 'polygon.io',
    desc: '美股实时和历史行情数据，免费层提供延迟数据和基本信息。',
    cat: '金融/汇率',
    auth: true,
    cors: true,
    url: 'https://polygon.io'
  },
  {
    id: 16,
    icon: '🏦',
    name: 'Open Exchange Rates',
    en: 'openexchangerates.org',
    desc: '汇率数据服务，免费层支持USD基准汇率，每月1000次。',
    cat: '金融/汇率',
    auth: true,
    cors: true,
    url: 'https://openexchangerates.org'
  },
  {
    id: 105,
    icon: '💹',
    name: 'Frankfurter',
    en: 'frankfurter.app',
    desc: '欧洲央行汇率数据，完全免费无需注册，支持历史汇率查询。',
    cat: '金融/汇率',
    auth: false,
    cors: true,
    url: 'https://www.frankfurter.app'
  },
  {
    id: 106,
    icon: '🏛️',
    name: 'Yahoo Finance (非官方)',
    en: 'query1.finance.yahoo.com',
    desc: '雅虎财经非官方接口，股票报价、历史数据，无需Key。',
    cat: '金融/汇率',
    auth: false,
    cors: false,
    url: 'https://finance.yahoo.com'
  },
  {
    id: 107,
    icon: '💎',
    name: 'CryptoCompare',
    en: 'cryptocompare.com',
    desc: '加密货币综合数据，价格、交易所、新闻，免费层每月25万次。',
    cat: '金融/汇率',
    auth: true,
    cors: true,
    url: 'https://min-api.cryptocompare.com'
  },
  {
    id: 108,
    icon: '📉',
    name: 'Binance API',
    en: 'binance.com',
    desc: '币安交易所公开接口，实时行情、K线、交易对，无需认证。',
    cat: '金融/汇率',
    auth: false,
    cors: true,
    url: 'https://binance-docs.github.io/apidocs'
  },

  // ── 娱乐/媒体 ──
  {
    id: 17,
    icon: '🎬',
    name: 'TMDB API',
    en: 'themoviedb.org',
    desc: '电影、电视剧数据库，海报、演员、评分等，免费无限制调用。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://www.themoviedb.org/documentation/api'
  },
  {
    id: 18,
    icon: '🎵',
    name: 'Last.fm API',
    en: 'last.fm',
    desc: '音乐数据服务，艺术家、专辑、歌曲信息及用户听歌数据。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://www.last.fm/api'
  },
  {
    id: 19,
    icon: '📚',
    name: 'Open Library',
    en: 'openlibrary.org',
    desc: '书籍数据库，包含数百万本书的元数据，完全开放免费使用。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://openlibrary.org/developers/api'
  },
  {
    id: 20,
    icon: '🎮',
    name: 'RAWG',
    en: 'rawg.io',
    desc: '游戏数据库API，500000+游戏，支持评分、截图、类别筛选。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://rawg.io/apidocs'
  },
  {
    id: 21,
    icon: '🎙️',
    name: 'Lyrics.ovh',
    en: 'lyrics.ovh',
    desc: '免费歌词查询接口，输入艺术家和歌曲名即可获取歌词。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://lyricsovh.docs.apiary.io'
  },
  {
    id: 22,
    icon: '📺',
    name: 'TVMaze',
    en: 'tvmaze.com',
    desc: '电视剧数据库，剧集信息、演员表、播出计划，完全免费。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://www.tvmaze.com/api'
  },
  {
    id: 23,
    icon: '🎲',
    name: 'Jikan',
    en: 'jikan.moe',
    desc: 'MyAnimeList非官方API，动漫、漫画数据，完全免费开放。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://jikan.moe'
  },
  {
    id: 24,
    icon: '🎯',
    name: 'BoardGameGeek',
    en: 'boardgamegeek.com',
    desc: '桌游数据接口，包含游戏信息、评分、玩家数据等。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://boardgamegeek.com/wiki/page/BGG_XML_API2'
  },
  {
    id: 25,
    icon: '🃏',
    name: 'Deck of Cards',
    en: 'deckofcardsapi.com',
    desc: '扑克牌模拟API，可创建和管理虚拟牌组，适合游戏开发。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://deckofcardsapi.com'
  },
  {
    id: 86,
    icon: '🔮',
    name: 'PokéAPI',
    en: 'pokeapi.co',
    desc: '宝可梦百科全书接口，所有精灵、招式、道具数据，完全免费。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://pokeapi.co'
  },
  {
    id: 87,
    icon: '🌟',
    name: 'Star Wars API (SWAPI)',
    en: 'swapi.dev',
    desc: '星球大战宇宙数据，飞船、角色、星球等，开放免费接口。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://swapi.dev'
  },
  {
    id: 89,
    icon: '😂',
    name: 'JokeAPI',
    en: 'jokeapi.dev',
    desc: '笑话生成接口，支持多种分类过滤，安全标记，完全免费。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://jokeapi.dev'
  },
  {
    id: 90,
    icon: '🔢',
    name: 'Open Trivia DB',
    en: 'opentdb.com',
    desc: '开放问答题库，15类别、多难度，可设置数量，无需注册。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://opentdb.com/api_config.php'
  },
  {
    id: 97,
    icon: '🐕',
    name: 'Dog API',
    en: 'dog.ceo',
    desc: '狗狗图片随机接口，按品种获取图片，完全免费无需注册。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://dog.ceo/dog-api'
  },
  {
    id: 98,
    icon: '🐱',
    name: 'The Cat API',
    en: 'thecatapi.com',
    desc: '猫咪图片、品种信息接口，支持搜索和投票功能，有免费层。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://thecatapi.com'
  },
  {
    id: 100,
    icon: '🎵',
    name: 'Spotify API',
    en: 'developer.spotify.com',
    desc: 'Spotify音乐数据，歌曲、专辑、播放列表、音频特征分析。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://developer.spotify.com/documentation/web-api'
  },
  {
    id: 109,
    icon: '🎬',
    name: 'OMDb API',
    en: 'omdbapi.com',
    desc: '电影数据库接口，通过标题或IMDb ID查询影片信息，免费层1000次/天。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://www.omdbapi.com'
  },
  {
    id: 110,
    icon: '📖',
    name: 'Google Books API',
    en: 'books.googleapis.com',
    desc: '谷歌图书搜索接口，书籍元数据、封面、预览链接，免费使用。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://developers.google.com/books'
  },
  {
    id: 111,
    icon: '🎭',
    name: 'Chuck Norris API',
    en: 'api.chucknorris.io',
    desc: 'Chuck Norris笑话生成接口，支持分类过滤，完全免费无需注册。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://api.chucknorris.io'
  },
  {
    id: 112,
    icon: '🦊',
    name: 'Fox API',
    en: 'randomfox.ca',
    desc: '随机狐狸图片接口，每次请求返回随机可爱狐狸照片，免费。',
    cat: '娱乐/媒体',
    auth: false,
    cors: true,
    url: 'https://randomfox.ca/floof'
  },

  // ── 工具/实用 ──
  {
    id: 26,
    icon: '🔗',
    name: '短链接API (is.gd)',
    en: 'is.gd',
    desc: '免费短链接生成，无需注册，直接GET请求即可创建短链。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://is.gd/apishorteningreference.php'
  },
  {
    id: 27,
    icon: '📋',
    name: 'JSONPlaceholder',
    en: 'jsonplaceholder.typicode.com',
    desc: '前端开发Mock数据接口，提供用户、文章、评论等假数据。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://jsonplaceholder.typicode.com'
  },
  {
    id: 28,
    icon: '🎰',
    name: 'Random.org',
    en: 'random.org',
    desc: '基于大气噪声的真随机数生成接口，用于彩票、密钥等。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://www.random.org/clients/http'
  },
  {
    id: 29,
    icon: '📅',
    name: 'Calendarific',
    en: 'calendarific.com',
    desc: '全球节假日API，支持200+国家，免费层每月1000次请求。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://calendarific.com'
  },
  {
    id: 30,
    icon: '📧',
    name: 'Mailboxlayer',
    en: 'mailboxlayer.com',
    desc: '邮箱地址验证API，检测格式、域名、SMTP可达性。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://mailboxlayer.com'
  },
  {
    id: 31,
    icon: '⏰',
    name: 'WorldTimeAPI',
    en: 'worldtimeapi.org',
    desc: '世界时区时间查询，按地区或IP获取当前时间，无需注册。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'http://worldtimeapi.org'
  },
  {
    id: 32,
    icon: '📝',
    name: 'REST Countries',
    en: 'restcountries.com',
    desc: '全球国家详细信息，包含国旗、语言、货币、面积等，完全免费。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://restcountries.com'
  },
  {
    id: 33,
    icon: '🔐',
    name: 'Have I Been Pwned',
    en: 'haveibeenpwned.com',
    desc: '检测邮箱/密码是否在数据泄露中出现，安全检测工具。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://haveibeenpwned.com/API/v3'
  },
  {
    id: 34,
    icon: '🧮',
    name: 'Numbers API',
    en: 'numbersapi.com',
    desc: '数字趣味信息接口，获取任意数字的有趣事实，无需Key。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'http://numbersapi.com'
  },
  {
    id: 35,
    icon: '🌈',
    name: 'ColorNames.org',
    en: 'colornames.org',
    desc: '颜色命名API，输入HEX值返回颜色名称，免费无限制。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://colornames.org'
  },
  {
    id: 36,
    icon: '📐',
    name: 'MathJS',
    en: 'api.mathjs.org',
    desc: '数学表达式计算API，支持复杂公式在线计算，无需注册。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://api.mathjs.org'
  },
  {
    id: 37,
    icon: '🔄',
    name: 'QR码生成API',
    en: 'goqr.me',
    desc: '二维码在线生成接口，支持URL、文本等内容，直接返回图片。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://goqr.me/api'
  },
  {
    id: 83,
    icon: '🔤',
    name: 'Google Translate API',
    en: 'cloud.google.com',
    desc: '每月50万字符免费翻译，支持100+语言互译。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://cloud.google.com/translate'
  },
  {
    id: 84,
    icon: '📝',
    name: 'MockAPI',
    en: 'mockapi.io',
    desc: '快速创建Mock RESTful接口，适合前端开发测试，有免费计划。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://mockapi.io'
  },
  {
    id: 85,
    icon: '🎭',
    name: 'FakerAPI',
    en: 'fakerapi.it',
    desc: '假数据生成接口，人员、公司、图片、信用卡等，完全免费。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://fakerapi.it'
  },
  {
    id: 88,
    icon: '🃏',
    name: 'Advice Slip',
    en: 'api.adviceslip.com',
    desc: '随机人生建议生成接口，简单RESTful，无需认证，适合练手。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://api.adviceslip.com'
  },
  {
    id: 113,
    icon: '🔎',
    name: 'SerpApi',
    en: 'serpapi.com',
    desc: '搜索引擎结果抓取，Google/Bing/百度等，免费层100次/月。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://serpapi.com'
  },
  {
    id: 114,
    icon: '📜',
    name: 'Abstract API',
    en: 'abstractapi.com',
    desc: '邮箱验证、IP定位、汇率等多合一工具API，免费层各250次/月。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://www.abstractapi.com'
  },
  {
    id: 115,
    icon: '🖼️',
    name: 'Screenshot API',
    en: 'screenshotapi.net',
    desc: '网页截图API，输入URL返回页面截图，免费层每月100次。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://screenshotapi.net'
  },
  {
    id: 116,
    icon: '🔔',
    name: 'Novu API',
    en: 'novu.co',
    desc: '开源通知基础设施，Email/SMS/Push推送，免费层每月3万次事件。',
    cat: '工具/实用',
    auth: true,
    cors: true,
    url: 'https://novu.co'
  },

  // ── AI/机器学习 ──
  {
    id: 38,
    icon: '🤖',
    name: 'OpenAI API (免费层)',
    en: 'platform.openai.com',
    desc: 'GPT系列模型，新用户赠送免费额度，支持文本生成、对话等。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://platform.openai.com'
  },
  {
    id: 39,
    icon: '🧠',
    name: 'Hugging Face',
    en: 'huggingface.co',
    desc: '数万个AI模型免费推理接口，NLP、图像、语音等任务均有。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://huggingface.co/inference-api'
  },
  {
    id: 40,
    icon: '💬',
    name: '百度文心一言',
    en: 'yiyan.baidu.com',
    desc: '百度大语言模型API，支持对话、创作、摘要等，有免费额度。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://cloud.baidu.com/product/wenxinworkshop'
  },
  {
    id: 41,
    icon: '🎨',
    name: 'Stability AI',
    en: 'stability.ai',
    desc: '图像生成AI接口，Stable Diffusion模型，新用户有免费Credits。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://stability.ai/developers'
  },
  {
    id: 42,
    icon: '🔤',
    name: 'LibreTranslate',
    en: 'libretranslate.com',
    desc: '开源免费翻译API，支持30+语言，可自托管，API完全免费。',
    cat: 'AI/机器学习',
    auth: false,
    cors: true,
    url: 'https://libretranslate.com'
  },
  {
    id: 43,
    icon: '🗣️',
    name: '讯飞开放平台',
    en: 'open.xfyun.cn',
    desc: '语音识别、合成、翻译等AI能力，新用户赠送免费调用量。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://open.xfyun.cn'
  },
  {
    id: 44,
    icon: '👁️',
    name: 'Google Vision (免费层)',
    en: 'cloud.google.com',
    desc: '图像识别API，每月1000次免费调用，支持OCR、标签检测等。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://cloud.google.com/vision'
  },
  {
    id: 45,
    icon: '📊',
    name: 'Clarifai',
    en: 'clarifai.com',
    desc: '视觉AI平台，图像分类、目标检测，免费层每月1000次操作。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://www.clarifai.com'
  },
  {
    id: 117,
    icon: '🦙',
    name: 'Ollama API',
    en: 'ollama.ai',
    desc: '本地运行大语言模型接口，Llama、Mistral等，完全免费开源。',
    cat: 'AI/机器学习',
    auth: false,
    cors: true,
    url: 'https://ollama.ai'
  },
  {
    id: 118,
    icon: '✨',
    name: 'Google Gemini API',
    en: 'ai.google.dev',
    desc: '谷歌Gemini大模型，免费层每分钟60次请求，支持多模态输入。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://ai.google.dev'
  },
  {
    id: 119,
    icon: '🤗',
    name: 'Cohere API',
    en: 'cohere.com',
    desc: '文本生成、嵌入向量、分类等NLP接口，免费层每月5百万token。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://cohere.com'
  },
  {
    id: 120,
    icon: '🧬',
    name: 'Replicate',
    en: 'replicate.com',
    desc: '云端运行AI模型，图像/视频/音频生成，新用户有免费额度。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://replicate.com'
  },

  // ── 新闻/数据 ──
  {
    id: 46,
    icon: '📰',
    name: 'NewsAPI',
    en: 'newsapi.org',
    desc: '全球新闻聚合接口，支持关键词、来源、语言筛选，免费开发者计划。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://newsapi.org'
  },
  {
    id: 47,
    icon: '🗞️',
    name: 'The Guardian API',
    en: 'theguardian.com',
    desc: '卫报新闻API，可搜索历史文章，免费层有合理使用限制。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://open-platform.theguardian.com'
  },
  {
    id: 48,
    icon: '📡',
    name: 'NYT API',
    en: 'nytimes.com',
    desc: '纽约时报开放API，文章搜索、头条、图书畅销榜等数据。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://developer.nytimes.com'
  },
  {
    id: 49,
    icon: '🦠',
    name: 'COVID-19 API',
    en: 'disease.sh',
    desc: '新冠疫情公开数据接口，全球统计数据，完全免费无需注册。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'https://disease.sh'
  },
  {
    id: 50,
    icon: '🌍',
    name: '世界银行 API',
    en: 'worldbank.org',
    desc: '全球发展指标数据，GDP、人口、教育等，完全公开免费使用。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'https://datahelpdesk.worldbank.org/knowledgebase/articles/889386'
  },
  {
    id: 51,
    icon: '🏛️',
    name: 'Data.gov',
    en: 'data.gov',
    desc: '美国政府开放数据平台，涵盖农业、健康、气候等各类数据集。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'https://www.data.gov'
  },
  {
    id: 52,
    icon: '📊',
    name: 'Our World in Data',
    en: 'ourworldindata.org',
    desc: '全球社会发展数据，教育、健康、环境等领域，开放下载使用。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'https://ourworldindata.org/data'
  },
  {
    id: 53,
    icon: '📈',
    name: 'FRED (美联储数据)',
    en: 'fred.stlouisfed.org',
    desc: '美联储经济研究数据，800000+经济时间序列，免费API访问。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://fred.stlouisfed.org/docs/api/fred'
  },
  {
    id: 91,
    icon: '🌿',
    name: 'NASA Open APIs',
    en: 'api.nasa.gov',
    desc: 'NASA公开接口，每日天文图、火星照片、小行星数据等。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://api.nasa.gov'
  },
  {
    id: 92,
    icon: '🚀',
    name: 'SpaceX API',
    en: 'github.com/r-spacex',
    desc: 'SpaceX发射数据，火箭、飞船、发射历史，完全开放免费。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'https://github.com/r-spacex/SpaceX-API'
  },
  {
    id: 93,
    icon: '🎓',
    name: 'Open Notify (ISS)',
    en: 'open-notify.org',
    desc: '国际空间站实时位置及当前在站宇航员信息，完全免费。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'http://open-notify.org'
  },
  {
    id: 95,
    icon: '🏊',
    name: 'UK Police Data',
    en: 'data.police.uk',
    desc: '英国警察数据接口，犯罪统计、警队信息，公开数据。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'https://data.police.uk/docs'
  },
  {
    id: 121,
    icon: '🌐',
    name: 'MediaStack',
    en: 'mediastack.com',
    desc: '实时全球新闻API，支持7500+来源，免费层每月500次请求。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://mediastack.com'
  },
  {
    id: 122,
    icon: '📻',
    name: 'GNews API',
    en: 'gnews.io',
    desc: 'Google新闻聚合接口，支持关键词搜索，免费层每天100次。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://gnews.io'
  },
  {
    id: 123,
    icon: '🗃️',
    name: 'CommonCrawl',
    en: 'commoncrawl.org',
    desc: '互联网爬虫公开数据集，数十亿网页存档，完全免费下载。',
    cat: '新闻/数据',
    auth: false,
    cors: true,
    url: 'https://commoncrawl.org'
  },

  // ── 社交/通信 ──
  {
    id: 54,
    icon: '📱',
    name: '微博开放平台',
    en: 'open.weibo.com',
    desc: '微博数据接口，支持发帖、读取、搜索等功能，需审核申请。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://open.weibo.com'
  },
  {
    id: 55,
    icon: '🐦',
    name: 'Twitter API v2',
    en: 'developer.twitter.com',
    desc: '推特数据API，免费层支持每月500次发帖和基本读取操作。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://developer.twitter.com'
  },
  {
    id: 56,
    icon: '📘',
    name: 'Facebook Graph API',
    en: 'developers.facebook.com',
    desc: 'Facebook开放平台，支持页面管理、数据读取等，需应用审核。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://developers.facebook.com'
  },
  {
    id: 57,
    icon: '📷',
    name: 'Instagram Basic Display',
    en: 'developers.facebook.com',
    desc: 'Instagram个人媒体读取接口，获取账户发布的图片和视频。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://developers.facebook.com/docs/instagram-basic-display-api'
  },
  {
    id: 58,
    icon: '💼',
    name: 'GitHub API',
    en: 'api.github.com',
    desc: 'GitHub开放接口，仓库、用户、提交等数据，未认证60次/小时。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://docs.github.com/rest'
  },
  {
    id: 59,
    icon: '🔖',
    name: 'Reddit API',
    en: 'reddit.com/dev/api',
    desc: 'Reddit内容接口，帖子、评论、投票等，免费开发者使用。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://www.reddit.com/dev/api'
  },
  {
    id: 60,
    icon: '💬',
    name: 'Telegram Bot API',
    en: 'core.telegram.org',
    desc: 'Telegram机器人接口，发送消息、文件、键盘等，完全免费。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://core.telegram.org/bots/api'
  },
  {
    id: 124,
    icon: '🎮',
    name: 'Discord API',
    en: 'discord.com/developers',
    desc: 'Discord机器人与应用接口，消息、服务器管理、Webhook等。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://discord.com/developers/docs'
  },
  {
    id: 125,
    icon: '💼',
    name: 'LinkedIn API',
    en: 'developer.linkedin.com',
    desc: 'LinkedIn职业社交平台接口，个人资料、公司信息读取。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://developer.linkedin.com'
  },
  {
    id: 126,
    icon: '📲',
    name: '微信公众平台API',
    en: 'developers.weixin.qq.com',
    desc: '微信公众号消息发送、用户管理、素材管理等接口。',
    cat: '社交/通信',
    auth: true,
    cors: false,
    url: 'https://developers.weixin.qq.com/doc/offiaccount/Getting_Started/Overview.html'
  },

  // ── 开发/技术 ──
  {
    id: 61,
    icon: '🐙',
    name: 'GitLab API',
    en: 'gitlab.com',
    desc: 'GitLab开放接口，项目管理、CI/CD、代码等，免费账户可用。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://docs.gitlab.com/ee/api'
  },
  {
    id: 62,
    icon: '🐳',
    name: 'Docker Hub API',
    en: 'hub.docker.com',
    desc: 'Docker镜像仓库接口，拉取镜像信息、标签、统计数据。',
    cat: '开发/技术',
    auth: false,
    cors: true,
    url: 'https://docs.docker.com/docker-hub/api/latest'
  },
  {
    id: 63,
    icon: '📦',
    name: 'npm Registry API',
    en: 'registry.npmjs.org',
    desc: 'npm包信息查询，版本、依赖、下载量等，完全公开免费。',
    cat: '开发/技术',
    auth: false,
    cors: true,
    url: 'https://github.com/npm/registry/blob/master/docs/REGISTRY-API.md'
  },
  {
    id: 64,
    icon: '🐍',
    name: 'PyPI JSON API',
    en: 'pypi.org',
    desc: 'Python包索引接口，获取包信息、版本、下载量，无需认证。',
    cat: '开发/技术',
    auth: false,
    cors: true,
    url: 'https://warehouse.pypa.io/api-reference/json.html'
  },
  {
    id: 65,
    icon: '⚡',
    name: 'Codeforces API',
    en: 'codeforces.com',
    desc: '竞赛编程平台接口，题目、用户、提交记录等数据，免费开放。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://codeforces.com/api/help'
  },
  {
    id: 66,
    icon: '🧪',
    name: 'Judge0',
    en: 'judge0.com',
    desc: '代码在线评测API，支持60+编程语言，免费tier可执行代码。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://judge0.com'
  },
  {
    id: 67,
    icon: '🌐',
    name: 'Whois API',
    en: 'whoisxmlapi.com',
    desc: '域名Whois查询接口，获取注册信息、过期时间等，有免费额度。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://www.whoisxmlapi.com'
  },
  {
    id: 68,
    icon: '🔍',
    name: 'VirusTotal API',
    en: 'virustotal.com',
    desc: '文件和URL安全检测，多引擎扫描，免费层每天4次请求。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://developers.virustotal.com'
  },
  {
    id: 69,
    icon: '📡',
    name: 'Uptime Robot API',
    en: 'uptimerobot.com',
    desc: '网站监控服务接口，获取监控器状态和响应时间历史数据。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://uptimerobot.com/api'
  },
  {
    id: 127,
    icon: '🔧',
    name: 'Postman Echo API',
    en: 'postman-echo.com',
    desc: 'HTTP请求测试接口，回显请求信息，适合调试开发，完全免费。',
    cat: '开发/技术',
    auth: false,
    cors: true,
    url: 'https://www.postman.com/postman/workspace/postman-public-workspace/documentation/631643-f695cab7-6878-eb55-7943-ad88e1ccfd65'
  },
  {
    id: 128,
    icon: '🛡️',
    name: 'Shodan API',
    en: 'shodan.io',
    desc: '互联网设备搜索引擎接口，查询开放端口、漏洞等，有免费额度。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://developer.shodan.io'
  },
  {
    id: 129,
    icon: '📊',
    name: 'Datadog API',
    en: 'docs.datadoghq.com',
    desc: '监控与可观测性平台接口，指标、日志、追踪，有免费层。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://docs.datadoghq.com/api'
  },

  // ── 图片/设计 ──
  {
    id: 70,
    icon: '🖼️',
    name: 'Unsplash API',
    en: 'unsplash.com',
    desc: '高质量免费图片，提供搜索和随机图片接口，免费层50次/小时。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://unsplash.com/developers'
  },
  {
    id: 71,
    icon: '📸',
    name: 'Pexels API',
    en: 'pexels.com',
    desc: '专业摄影图片库接口，搜索和下载免费图片，每月200请求。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://www.pexels.com/api'
  },
  {
    id: 72,
    icon: '🎨',
    name: 'Pixabay API',
    en: 'pixabay.com',
    desc: '图片、插图、视频素材库，免费接口支持搜索和获取媒体资源。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://pixabay.com/api/docs'
  },
  {
    id: 73,
    icon: '😀',
    name: 'DiceBear Avatars',
    en: 'dicebear.com',
    desc: 'SVG头像生成接口，多种风格，输入种子值生成唯一头像。',
    cat: '图片/设计',
    auth: false,
    cors: true,
    url: 'https://www.dicebear.com/introduction'
  },
  {
    id: 74,
    icon: '🖋️',
    name: 'Google Fonts API',
    en: 'fonts.google.com',
    desc: 'Google字体加载接口，1000+开源字体，直接CSS引入使用。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://developers.google.com/fonts/docs/developer_api'
  },
  {
    id: 75,
    icon: '🌅',
    name: 'Lorem Picsum',
    en: 'picsum.photos',
    desc: '占位图片接口，指定尺寸返回随机照片，无需注册直接使用。',
    cat: '图片/设计',
    auth: false,
    cors: true,
    url: 'https://picsum.photos'
  },
  {
    id: 76,
    icon: '🗂️',
    name: 'Flickr API',
    en: 'flickr.com',
    desc: 'Flickr照片分享平台接口，搜索和获取公开照片，免费开发者使用。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://www.flickr.com/services/api'
  },
  {
    id: 130,
    icon: '🖌️',
    name: 'Cloudinary API',
    en: 'cloudinary.com',
    desc: '图片/视频上传、转换、优化CDN接口，免费层25GB存储。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://cloudinary.com/documentation'
  },
  {
    id: 131,
    icon: '🎞️',
    name: 'Giphy API',
    en: 'developers.giphy.com',
    desc: '全球最大GIF库接口，搜索、随机、趋势GIF，免费开发者Key。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://developers.giphy.com'
  },
  {
    id: 132,
    icon: '🗃️',
    name: 'Imgur API',
    en: 'apidocs.imgur.com',
    desc: 'Imgur图片托管接口，上传、搜索、画廊，免费匿名上传。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://apidocs.imgur.com'
  },

  // ── 健康/生活 ──
  {
    id: 77,
    icon: '🍎',
    name: 'Open Food Facts',
    en: 'openfoodfacts.org',
    desc: '食品营养成分数据库，扫描条码获取成分信息，完全开放。',
    cat: '健康/生活',
    auth: false,
    cors: true,
    url: 'https://world.openfoodfacts.org/data'
  },
  {
    id: 78,
    icon: '🥗',
    name: 'Spoonacular',
    en: 'spoonacular.com',
    desc: '食谱和营养分析API，支持搜索食谱、获取营养数据，有免费额度。',
    cat: '健康/生活',
    auth: true,
    cors: true,
    url: 'https://spoonacular.com/food-api'
  },
  {
    id: 79,
    icon: '🏋️',
    name: 'ExerciseDB',
    en: 'exercisedb.p.rapidapi.com',
    desc: '运动锻炼数据库，800+运动动作、GIF演示、肌肉分类。',
    cat: '健康/生活',
    auth: true,
    cors: true,
    url: 'https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb'
  },
  {
    id: 80,
    icon: '💊',
    name: 'Open FDA',
    en: 'open.fda.gov',
    desc: '美国FDA开放数据，药品不良反应、召回事件等医疗数据。',
    cat: '健康/生活',
    auth: false,
    cors: true,
    url: 'https://open.fda.gov/apis'
  },
  {
    id: 81,
    icon: '🧘',
    name: 'Nutritionix',
    en: 'nutritionix.com',
    desc: '食物营养数据接口，自然语言输入获取卡路里等营养信息。',
    cat: '健康/生活',
    auth: true,
    cors: true,
    url: 'https://www.nutritionix.com/business/api'
  },
  {
    id: 82,
    icon: '🚴',
    name: 'Strava API',
    en: 'strava.com',
    desc: '运动记录平台接口，获取跑步、骑行、游泳等活动数据。',
    cat: '健康/生活',
    auth: true,
    cors: true,
    url: 'https://developers.strava.com'
  },
  {
    id: 96,
    icon: '🍺',
    name: 'Open Brewery DB',
    en: 'openbrewerydb.org',
    desc: '全美啤酒厂数据库，地址、类型、联系方式等，完全开放。',
    cat: '健康/生活',
    auth: false,
    cors: true,
    url: 'https://www.openbrewerydb.org'
  },
  {
    id: 133,
    icon: '🍽️',
    name: 'TheMealDB',
    en: 'themealdb.com',
    desc: '全球菜谱数据库，食材、步骤、分类，免费API无需注册。',
    cat: '健康/生活',
    auth: false,
    cors: true,
    url: 'https://www.themealdb.com/api.php'
  },
  {
    id: 134,
    icon: '🥤',
    name: 'TheCocktailDB',
    en: 'thecocktaildb.com',
    desc: '鸡尾酒与饮品数据库，配方、图片、分类，免费层完全开放。',
    cat: '健康/生活',
    auth: false,
    cors: true,
    url: 'https://www.thecocktaildb.com/api.php'
  },
  {
    id: 135,
    icon: '🦷',
    name: 'Open Disease API',
    en: 'disease.sh',
    desc: '疾病与健康数据，流感、疟疾、COVID等统计，完全免费。',
    cat: '健康/生活',
    auth: false,
    cors: true,
    url: 'https://disease.sh/docs'
  },

  // ── 电商/支付 ──
  {
    id: 136,
    icon: '🛍️',
    name: 'Stripe API',
    en: 'stripe.com',
    desc: '全球领先支付接口，支持信用卡、订阅、发票，测试环境免费。',
    cat: '电商/支付',
    auth: true,
    cors: true,
    url: 'https://stripe.com/docs/api'
  },
  {
    id: 137,
    icon: '💳',
    name: 'PayPal API',
    en: 'developer.paypal.com',
    desc: 'PayPal支付接口，沙盒环境免费测试，支持全球多货币支付。',
    cat: '电商/支付',
    auth: true,
    cors: true,
    url: 'https://developer.paypal.com/docs/api/overview'
  },
  {
    id: 138,
    icon: '🏪',
    name: 'WooCommerce API',
    en: 'woocommerce.github.io',
    desc: 'WordPress电商插件REST接口，商品、订单、客户管理。',
    cat: '电商/支付',
    auth: true,
    cors: true,
    url: 'https://woocommerce.github.io/woocommerce-rest-api-docs'
  },
  {
    id: 139,
    icon: '🛒',
    name: 'Shopify API',
    en: 'shopify.dev',
    desc: 'Shopify电商平台接口，商品、订单、用户数据，开发账户免费。',
    cat: '电商/支付',
    auth: true,
    cors: true,
    url: 'https://shopify.dev/docs/api'
  },
  {
    id: 140,
    icon: '📦',
    name: 'Open Food Facts Prices',
    en: 'prices.openfoodfacts.org',
    desc: '全球食品价格众包数据，实时价格对比，完全开放免费。',
    cat: '电商/支付',
    auth: false,
    cors: true,
    url: 'https://prices.openfoodfacts.org/api/docs'
  },
  {
    id: 141,
    icon: '💰',
    name: '支付宝开放平台',
    en: 'openhome.alipay.com',
    desc: '支付宝支付、小程序、营销等接口，沙箱环境免费开发调试。',
    cat: '电商/支付',
    auth: true,
    cors: false,
    url: 'https://openhome.alipay.com'
  },
  {
    id: 142,
    icon: '🧾',
    name: '微信支付API',
    en: 'pay.weixin.qq.com',
    desc: '微信支付Native、JSAPI、小程序支付，沙箱环境免费测试。',
    cat: '电商/支付',
    auth: true,
    cors: false,
    url: 'https://pay.weixin.qq.com/wiki/doc/apiv3/index.shtml'
  },

  // ── 教育/学术 ──
  {
    id: 143,
    icon: '📐',
    name: 'Wolfram Alpha API',
    en: 'wolframalpha.com',
    desc: '计算知识引擎接口，数学、科学、历史等问答，免费2000次/月。',
    cat: '教育/学术',
    auth: true,
    cors: true,
    url: 'https://products.wolframalpha.com/api'
  },
  {
    id: 144,
    icon: '🔬',
    name: 'PubMed API',
    en: 'pubmed.ncbi.nlm.nih.gov',
    desc: '美国国立医学图书馆文献数据库，生物医学论文检索，完全免费。',
    cat: '教育/学术',
    auth: false,
    cors: true,
    url: 'https://www.ncbi.nlm.nih.gov/home/develop/api.shtml'
  },
  {
    id: 145,
    icon: '📜',
    name: 'arXiv API',
    en: 'arxiv.org',
    desc: '预印本论文库，物理、数学、计算机等领域，完全开放免费。',
    cat: '教育/学术',
    auth: false,
    cors: true,
    url: 'https://arxiv.org/help/api'
  },
  {
    id: 146,
    icon: '🎓',
    name: 'Coursera API',
    en: 'build.coursera.org',
    desc: '在线课程数据接口，课程目录、讲师信息，开放合作伙伴使用。',
    cat: '教育/学术',
    auth: true,
    cors: true,
    url: 'https://build.coursera.org/app-platform/catalog'
  },
  {
    id: 147,
    icon: '📕',
    name: 'Open Textbook Library',
    en: 'open.umn.edu',
    desc: '开放教科书资源API，学科教材检索，完全免费开放使用。',
    cat: '教育/学术',
    auth: false,
    cors: true,
    url: 'https://open.umn.edu/opentextbooks'
  },
  {
    id: 148,
    icon: '🌍',
    name: 'Wikipedia API',
    en: 'wikipedia.org',
    desc: '维基百科内容接口，搜索、页面内容、摘要，完全免费开放。',
    cat: '教育/学术',
    auth: false,
    cors: true,
    url: 'https://www.mediawiki.org/wiki/API:Main_page'
  },
  {
    id: 149,
    icon: '🔭',
    name: 'NASA ADS API',
    en: 'ui.adsabs.harvard.edu',
    desc: '哈佛天体物理数据系统，天文学论文检索，免费注册使用。',
    cat: '教育/学术',
    auth: true,
    cors: true,
    url: 'https://ui.adsabs.harvard.edu/help/api'
  },

  // ── 交通/出行 ──
  {
    id: 150,
    icon: '✈️',
    name: 'AviationStack',
    en: 'aviationstack.com',
    desc: '全球航班实时数据，航班状态、时刻表、航空公司，免费层500次/月。',
    cat: '交通/出行',
    auth: true,
    cors: true,
    url: 'https://aviationstack.com'
  },
  {
    id: 151,
    icon: '🚂',
    name: 'OpenRailwayMap API',
    en: 'openrailwaymap.org',
    desc: '全球铁路基础设施数据，线路、车站、信号，完全开放免费。',
    cat: '交通/出行',
    auth: false,
    cors: true,
    url: 'https://wiki.openstreetmap.org/wiki/OpenRailwayMap/API'
  },
  {
    id: 152,
    icon: '🚌',
    name: 'TransLoc API',
    en: 'transloc.com',
    desc: '公共交通实时到站数据，公交、地铁到站时间，有免费额度。',
    cat: '交通/出行',
    auth: true,
    cors: true,
    url: 'https://transloc.com/api'
  },
  {
    id: 153,
    icon: '🚗',
    name: 'Google Maps Routes',
    en: 'maps.googleapis.com',
    desc: '谷歌地图路线规划接口，驾车、步行、公交，每月$200免费额度。',
    cat: '交通/出行',
    auth: true,
    cors: true,
    url: 'https://developers.google.com/maps/documentation/routes'
  },
  {
    id: 154,
    icon: '🛳️',
    name: 'MarineTraffic API',
    en: 'marinetraffic.com',
    desc: '全球船舶实时位置追踪，AIS数据，有免费开发者计划。',
    cat: '交通/出行',
    auth: true,
    cors: true,
    url: 'https://www.marinetraffic.com/en/ais-api-services'
  },
  {
    id: 155,
    icon: '🚲',
    name: 'CityBikes API',
    en: 'api.citybik.es',
    desc: '全球共享单车站点数据，实时可用车辆数量，完全免费开放。',
    cat: '交通/出行',
    auth: false,
    cors: true,
    url: 'https://api.citybik.es'
  },
  {
    id: 156,
    icon: '🛺',
    name: '高德出行API',
    en: 'lbs.amap.com',
    desc: '高德地图公交、地铁、骑行路线规划，实时路况查询接口。',
    cat: '交通/出行',
    auth: true,
    cors: true,
    url: 'https://lbs.amap.com/api/webservice/guide/api/direction'
  },

  // ── 政务/公开 ──
  {
    id: 157,
    icon: '🏛️',
    name: '美国国会API',
    en: 'api.congress.gov',
    desc: '美国国会立法数据，法案、投票、议员信息，免费注册使用。',
    cat: '政务/公开',
    auth: true,
    cors: true,
    url: 'https://api.congress.gov'
  },
  {
    id: 158,
    icon: '📋',
    name: '英国政府数据API',
    en: 'api.gov.uk',
    desc: '英国政府开放数据，法规、公告、政府服务查询接口。',
    cat: '政务/公开',
    auth: false,
    cors: true,
    url: 'https://www.api.gov.uk'
  },
  {
    id: 159,
    icon: '🇨🇳',
    name: '国家数据API',
    en: 'data.stats.gov.cn',
    desc: '中国国家统计局开放数据，GDP、人口、就业等统计指标。',
    cat: '政务/公开',
    auth: true,
    cors: false,
    url: 'https://data.stats.gov.cn/easyquery.htm'
  },
  {
    id: 160,
    icon: '🌏',
    name: '联合国数据API',
    en: 'data.un.org',
    desc: '联合国统计数据，全球可持续发展目标、各国指标数据。',
    cat: '政务/公开',
    auth: false,
    cors: true,
    url: 'https://data.un.org/Host.aspx?Content=API'
  },
  {
    id: 161,
    icon: '📊',
    name: '欧盟开放数据',
    en: 'data.europa.eu',
    desc: '欧盟官方开放数据门户，政策、统计、地理等数十万数据集。',
    cat: '政务/公开',
    auth: false,
    cors: true,
    url: 'https://data.europa.eu/en'
  },
  {
    id: 162,
    icon: '🗳️',
    name: 'ProPublica Congress API',
    en: 'projects.propublica.org',
    desc: '美国国会成员、投票记录、出席率等政务数据，免费开放。',
    cat: '政务/公开',
    auth: true,
    cors: true,
    url: 'https://projects.propublica.org/api-docs/congress-api'
  }
]

const filteredApis = computed(() => {
  const q = searchQuery.value.toLowerCase()
  return apis.filter((a) => {
    const matchCat = currentFilter.value === '全部' || a.cat === currentFilter.value
    const matchQ =
      !q ||
      a.name.toLowerCase().includes(q) ||
      a.desc.toLowerCase().includes(q) ||
      a.en.toLowerCase().includes(q) ||
      a.cat.includes(q)
    return matchCat && matchQ
  })
})

const pagedApis = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredApis.value.slice(start, start + pageSize)
})

function setFilter(cat: string) {
  currentFilter.value = cat
  currentPage.value = 1
}

function onPageChange(page: number) {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(searchQuery, () => {
  currentPage.value = 1
})

function openUrl(url: string) {
  window.open(url, '_blank')
}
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

/* 分页样式覆盖 */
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
