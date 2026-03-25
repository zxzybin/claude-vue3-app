import { MockMethod } from 'vite-plugin-mock'

// API 数据
const apisData = [
  // ── 天气/地理 ──
  {
    id: 1,
    icon: '🌤️',
    name: 'OpenWeatherMap',
    en: 'openweathermap.org',
    desc: '全球天气数据,支持当前天气、预报、历史数据。免费层每分钟60次调用。',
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
    desc: '轻量级天气接口,支持文本和JSON格式,无需注册,直接使用。',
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
    desc: '国内最常用地图接口,提供地理编码、路线规划、POI搜索等。',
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
    desc: '百度地图开放平台,支持地图展示、定位、路线规划等功能。',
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
    desc: 'IP地址地理位置查询,返回国家、城市、经纬度等信息,无需Key。',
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
    desc: 'IP地址详细信息,包含ISP、时区、地理位置,每月5万次免费。',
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
    desc: '国内优质天气服务,支持实时天气、15天预报、空气质量等。',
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
    desc: '国家地理信息公共服务平台,提供地图、地名、路线等服务。',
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
    desc: 'OpenStreetMap地理编码服务,地址转坐标/坐标转地址,完全免费。',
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
    desc: '全球空气质量数据平台,实时PM2.5、O3等污染物数据。',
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
    desc: '谷歌地理编码接口,地址转坐标,每月$200免费额度。',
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
    desc: '完全免费的开源天气预报API,无需注册,支持全球位置7天预报。',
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
    desc: '开放地形高程数据,输入坐标返回海拔高度,完全免费。',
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
    desc: '全球地理数据库,地名、邮编、时区查询,免费注册后使用。',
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
    desc: 'NASA地球观测自然事件跟踪,台风、火灾、火山等实时数据。',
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
    desc: '汇率查询接口,支持160+货币,免费层每月1500次请求。',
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
    desc: '专业外汇汇率API,实时和历史汇率,免费每月100次。',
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
    desc: '股票、外汇、加密货币数据,免费层每天500次API调用。',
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
    desc: '加密货币数据接口,价格、市值、交易量等,无需注册可直接使用。',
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
    desc: '实时加密货币资产和市场数据,WebSocket支持实时推送。',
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
    desc: '美股实时和历史行情数据,免费层提供延迟数据和基本信息。',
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
    desc: '汇率数据服务,免费层支持USD基准汇率,每月1000次。',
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
    desc: '欧洲央行汇率数据,完全免费无需注册,支持历史汇率查询。',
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
    desc: '雅虎财经非官方接口,股票报价、历史数据,无需Key。',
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
    desc: '加密货币综合数据,价格、交易所、新闻,免费层每月25万次。',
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
    desc: '币安交易所公开接口,实时行情、K线、交易对,无需认证。',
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
    desc: '电影、电视剧数据库,海报、演员、评分等,免费无限制调用。',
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
    desc: '音乐数据服务,艺术家、专辑、歌曲信息及用户听歌数据。',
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
    desc: '书籍数据库,包含数百万本书的元数据,完全开放免费使用。',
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
    desc: '游戏数据库API,500000+游戏,支持评分、截图、类别筛选。',
    cat: '娱乐/媒体',
    auth: true,
    cors: true,
    url: 'https://rawg.io/apidocs'
  },

  // ── 工具/实用 ──
  {
    id: 26,
    icon: '🔗',
    name: '短链接API (is.gd)',
    en: 'is.gd',
    desc: '免费短链接生成,无需注册,直接GET请求即可创建短链。',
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
    desc: '前端开发Mock数据接口,提供用户、文章、评论等假数据。',
    cat: '工具/实用',
    auth: false,
    cors: true,
    url: 'https://jsonplaceholder.typicode.com'
  },

  // ── AI/机器学习 ──
  {
    id: 38,
    icon: '🤖',
    name: 'OpenAI API (免费层)',
    en: 'platform.openai.com',
    desc: 'GPT系列模型,新用户赠送免费额度,支持文本生成、对话等。',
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
    desc: '数万个AI模型免费推理接口,NLP、图像、语音等任务均有。',
    cat: 'AI/机器学习',
    auth: true,
    cors: true,
    url: 'https://huggingface.co/inference-api'
  },

  // ── 新闻/数据 ──
  {
    id: 46,
    icon: '📰',
    name: 'NewsAPI',
    en: 'newsapi.org',
    desc: '全球新闻聚合接口,支持关键词、来源、语言筛选,免费开发者计划。',
    cat: '新闻/数据',
    auth: true,
    cors: true,
    url: 'https://newsapi.org'
  },

  // ── 社交/通信 ──
  {
    id: 54,
    icon: '📱',
    name: '微博开放平台',
    en: 'open.weibo.com',
    desc: '微博数据接口,支持发帖、读取、搜索等功能,需审核申请。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://open.weibo.com'
  },
  {
    id: 58,
    icon: '💼',
    name: 'GitHub API',
    en: 'api.github.com',
    desc: 'GitHub开放接口,仓库、用户、提交等数据,未认证60次/小时。',
    cat: '社交/通信',
    auth: true,
    cors: true,
    url: 'https://docs.github.com/rest'
  },

  // ── 开发/技术 ──
  {
    id: 61,
    icon: '🐙',
    name: 'GitLab API',
    en: 'gitlab.com',
    desc: 'GitLab开放接口,项目管理、CI/CD、代码等,免费账户可用。',
    cat: '开发/技术',
    auth: true,
    cors: true,
    url: 'https://docs.gitlab.com/ee/api'
  },

  // ── 图片/设计 ──
  {
    id: 70,
    icon: '🖼️',
    name: 'Unsplash API',
    en: 'unsplash.com',
    desc: '高质量免费图片,提供搜索和随机图片接口,免费层50次/小时。',
    cat: '图片/设计',
    auth: true,
    cors: true,
    url: 'https://unsplash.com/developers'
  },

  // ── 健康/生活 ──
  {
    id: 77,
    icon: '🍎',
    name: 'Open Food Facts',
    en: 'openfoodfacts.org',
    desc: '食品营养成分数据库,扫描条码获取成分信息,完全开放。',
    cat: '健康/生活',
    auth: false,
    cors: true,
    url: 'https://world.openfoodfacts.org/data'
  },

  // ── 电商/支付 ──
  {
    id: 136,
    icon: '🛍️',
    name: 'Stripe API',
    en: 'stripe.com',
    desc: '全球领先支付接口,支持信用卡、订阅、发票,测试环境免费。',
    cat: '电商/支付',
    auth: true,
    cors: true,
    url: 'https://stripe.com/docs/api'
  },

  // ── 教育/学术 ──
  {
    id: 143,
    icon: '📐',
    name: 'Wolfram Alpha API',
    en: 'wolframalpha.com',
    desc: '计算知识引擎接口,数学、科学、历史等问答,免费2000次/月。',
    cat: '教育/学术',
    auth: true,
    cors: true,
    url: 'https://products.wolframalpha.com/api'
  },

  // ── 交通/出行 ──
  {
    id: 150,
    icon: '✈️',
    name: 'AviationStack',
    en: 'aviationstack.com',
    desc: '全球航班实时数据,航班状态、时刻表、航空公司,免费层500次/月。',
    cat: '交通/出行',
    auth: true,
    cors: true,
    url: 'https://aviationstack.com'
  },

  // ── 政务/公开 ──
  {
    id: 157,
    icon: '🏛️',
    name: '美国国会API',
    en: 'api.congress.gov',
    desc: '美国国会立法数据,法案、投票、议员信息,免费注册使用。',
    cat: '政务/公开',
    auth: true,
    cors: true,
    url: 'https://api.congress.gov'
  }
]

export default [
  {
    url: '/api/apis',
    method: 'get',
    response: ({ query }: any) => {
      const page = parseInt(query.page) || 1
      const pageSize = parseInt(query.pageSize) || 10
      const category = query.category || '全部'
      const keyword = query.keyword || ''

      // 过滤数据
      let filteredData = apisData

      // 按分类过滤
      if (category && category !== '全部') {
        filteredData = filteredData.filter((item) => item.cat === category)
      }

      // 按关键词过滤
      if (keyword) {
        const lowerKeyword = keyword.toLowerCase()
        filteredData = filteredData.filter(
          (item) =>
            item.name.toLowerCase().includes(lowerKeyword) ||
            item.desc.toLowerCase().includes(lowerKeyword) ||
            item.en.toLowerCase().includes(lowerKeyword) ||
            item.cat.includes(lowerKeyword)
        )
      }

      // 计算分页
      const total = filteredData.length
      const start = (page - 1) * pageSize
      const end = start + pageSize
      const list = filteredData.slice(start, end)

      return {
        code: 200,
        message: 'success',
        data: {
          list,
          total,
          page,
          pageSize,
          totalPages: Math.ceil(total / pageSize)
        }
      }
    }
  },
  {
    url: '/api/categories',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: [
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
      }
    }
  }
] as MockMethod[]
