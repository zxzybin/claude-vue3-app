<template>
  <div class="page-wrapper">
    <div class="noise-overlay"></div>

    <header>
      <div class="header-inner">
        <div class="eyebrow">● Video Resources</div>
        <h1>全球视频平台大全</h1>
        <p class="subtitle">
          精选全球知名视频平台，涵盖综合、短视频、动漫、教育、直播等多个领域，一站式发现优质视频内容。
        </p>
        <div class="stats-bar">
          <div class="stat">
            <span class="stat-num">{{ totalSites }}</span><span class="stat-label">平台数量</span>
          </div>
          <div class="stat">
            <span class="stat-num">{{ categories.length - 1 }}</span><span class="stat-label">分类</span>
          </div>
          <div class="stat">
            <span class="stat-num">🌐</span><span class="stat-label">全球覆盖</span>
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
        <template v-if="pagedList.length === 0">
          <div class="no-results">
            <div class="big">🎬</div>
            <p>没有找到匹配的平台</p>
          </div>
        </template>
        <template v-else>
          <div
            v-for="(site, i) in pagedList"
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
          show-quick-jumper
          :show-total="(t: number) => `共 ${t} 个平台`"
          @change="onPageChange"
        />
      </div>
    </main>

    <footer>全球视频平台大全 · 数据仅供参考，请以各官方网站为准</footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface VideoSite {
  id: number
  icon: string
  name: string
  en: string
  desc: string
  cat: string
  region: '国内' | '海外'
  url: string
}

const allSites: VideoSite[] = [
  // ── 综合视频（国内）──
  { id: 1, icon: '📺', name: '爱奇艺', en: 'iqiyi.com', desc: '国内领先的在线视频平台，拥有大量正版电影、电视剧、综艺节目及自制内容。', cat: '综合视频', region: '国内', url: 'https://www.iqiyi.com' },
  { id: 2, icon: '▶️', name: '优酷', en: 'youku.com', desc: '阿里旗下视频平台，提供影视、综艺、纪录片等多元内容，国内三大视频平台之一。', cat: '综合视频', region: '国内', url: 'https://www.youku.com' },
  { id: 3, icon: '🎭', name: '腾讯视频', en: 'v.qq.com', desc: '腾讯旗下视频平台，正版高清影视资源丰富，独家院线及热播剧集众多。', cat: '综合视频', region: '国内', url: 'https://v.qq.com' },
  { id: 4, icon: '🌊', name: '芒果TV', en: 'mgtv.com', desc: '湖南广播电视台旗下平台，以综艺节目见长，独播大量湖南卫视内容。', cat: '综合视频', region: '国内', url: 'https://www.mgtv.com' },
  { id: 5, icon: '🎬', name: '搜狐视频', en: 'tv.sohu.com', desc: '搜狐旗下视频平台，提供影视剧、综艺、纪录片等，部分内容免费观看。', cat: '综合视频', region: '国内', url: 'https://tv.sohu.com' },
  { id: 6, icon: '🎞️', name: '乐视视频', en: 'le.com', desc: '乐视网旗下视频平台，提供电影、电视剧等多类型正版内容。', cat: '综合视频', region: '国内', url: 'https://www.le.com' },
  { id: 7, icon: '📡', name: '央视网', en: 'cctv.com', desc: '中央电视台官方网络平台，提供新闻、综艺、纪录片等权威内容直播与点播。', cat: '综合视频', region: '国内', url: 'https://www.cctv.com' },
  { id: 8, icon: '🎥', name: '1905电影网', en: '1905.com', desc: '专注中国电影的网络平台，收录大量华语经典老片及新片点播资源。', cat: '综合视频', region: '国内', url: 'https://www.1905.com' },
  { id: 9, icon: '🍿', name: '风行视频', en: 'fun.tv', desc: '正版高清视频平台，以影视资源为主，支持多端播放。', cat: '综合视频', region: '国内', url: 'https://www.fun.tv' },
  { id: 10, icon: '🌟', name: '华数TV', en: 'wasu.cn', desc: '华数传媒旗下视频平台，提供正版影视及直播内容，覆盖多种终端。', cat: '综合视频', region: '国内', url: 'https://www.wasu.cn' },

  // ── 综合视频（海外）──
  { id: 11, icon: '▶️', name: 'YouTube', en: 'youtube.com', desc: '全球最大视频平台，每分钟上传500小时内容，覆盖几乎所有话题与语言。', cat: '综合视频', region: '海外', url: 'https://www.youtube.com' },
  { id: 12, icon: '🎬', name: 'Vimeo', en: 'vimeo.com', desc: '专注高质量创意视频的平台，深受导演、设计师和艺术家喜爱。', cat: '综合视频', region: '海外', url: 'https://vimeo.com' },
  { id: 13, icon: '📹', name: 'Dailymotion', en: 'dailymotion.com', desc: '法国视频平台，拥有大量新闻、体育、娱乐内容，全球用户覆盖广泛。', cat: '综合视频', region: '海外', url: 'https://www.dailymotion.com' },
  { id: 14, icon: '🎞️', name: 'Rumble', en: 'rumble.com', desc: '加拿大视频平台，以独立内容创作者为主，标榜言论自由，近年增长迅速。', cat: '综合视频', region: '海外', url: 'https://rumble.com' },
  { id: 15, icon: '🌐', name: 'Odysee', en: 'odysee.com', desc: '基于区块链技术的去中心化视频平台，内容创作者可获得加密货币奖励。', cat: '综合视频', region: '海外', url: 'https://odysee.com' },
  { id: 16, icon: '📺', name: 'Veoh', en: 'veoh.com', desc: '老牌视频平台，支持长视频上传，电影、电视节目内容丰富。', cat: '综合视频', region: '海外', url: 'https://www.veoh.com' },

  // ── 短视频──
  { id: 17, icon: '🎵', name: '抖音', en: 'douyin.com', desc: '字节跳动旗下短视频平台，日活超6亿，算法推荐精准，引领短视频潮流。', cat: '短视频', region: '国内', url: 'https://www.douyin.com' },
  { id: 18, icon: '🙈', name: '快手', en: 'kuaishou.com', desc: '主打真实记录生活的短视频平台，用户群体广泛，直播电商能力强劲。', cat: '短视频', region: '国内', url: 'https://www.kuaishou.com' },
  { id: 19, icon: '🎪', name: '微视', en: 'weishi.qq.com', desc: '腾讯旗下短视频平台，与微信、QQ深度整合，支持内容一键分享。', cat: '短视频', region: '国内', url: 'https://weishi.qq.com' },
  { id: 20, icon: '🎭', name: 'TikTok', en: 'tiktok.com', desc: '抖音国际版，全球下载量最高的应用之一，风靡150+个国家和地区。', cat: '短视频', region: '海外', url: 'https://www.tiktok.com' },
  { id: 21, icon: '📸', name: 'Instagram Reels', en: 'instagram.com', desc: 'Meta旗下图片社交平台的短视频功能，与Stories深度整合，内容精致。', cat: '短视频', region: '海外', url: 'https://www.instagram.com/reels' },
  { id: 22, icon: '👻', name: 'Snapchat', en: 'snapchat.com', desc: '阅后即焚短视频社交平台，AR滤镜技术领先，深受年轻用户喜爱。', cat: '短视频', region: '海外', url: 'https://www.snapchat.com' },
  { id: 23, icon: '🔮', name: 'Triller', en: 'triller.co', desc: '美国音乐短视频平台，以AI辅助视频创作为特色，与众多音乐人合作。', cat: '短视频', region: '海外', url: 'https://triller.co' },
  { id: 24, icon: '🎶', name: 'Likee', en: 'likee.video', desc: '新加坡短视频平台，特效功能丰富，在东南亚及中东地区用户众多。', cat: '短视频', region: '海外', url: 'https://likee.video' },

  // ── 流媒体/OTT ──
  { id: 25, icon: '🎬', name: 'Netflix', en: 'netflix.com', desc: '全球最大流媒体平台，拥有大量自制剧、电影，覆盖190+国家地区。', cat: '流媒体/OTT', region: '海外', url: 'https://www.netflix.com' },
  { id: 26, icon: '⭐', name: 'Disney+', en: 'disneyplus.com', desc: '迪士尼旗下流媒体，涵盖漫威、星球大战、皮克斯等顶级IP内容。', cat: '流媒体/OTT', region: '海外', url: 'https://www.disneyplus.com' },
  { id: 27, icon: '🌀', name: 'HBO Max', en: 'max.com', desc: 'Warner Bros. Discovery旗下Max平台，HBO精品剧、DC电影、华纳院线资源。', cat: '流媒体/OTT', region: '海外', url: 'https://www.max.com' },
  { id: 28, icon: '🔥', name: 'Hulu', en: 'hulu.com', desc: '美国流媒体服务，提供当季热播剧次日更新，兼有直播电视功能。', cat: '流媒体/OTT', region: '海外', url: 'https://www.hulu.com' },
  { id: 29, icon: '🎭', name: 'Apple TV+', en: 'tv.apple.com', desc: '苹果出品流媒体，自制内容品质极高，屡获奥斯卡及艾美奖提名。', cat: '流媒体/OTT', region: '海外', url: 'https://tv.apple.com' },
  { id: 30, icon: '📦', name: 'Amazon Prime Video', en: 'primevideo.com', desc: '亚马逊Prime会员视频服务，自制剧《指环王》《权力的游戏》前传备受关注。', cat: '流媒体/OTT', region: '海外', url: 'https://www.primevideo.com' },
  { id: 31, icon: '🦚', name: 'Peacock', en: 'peacocktv.com', desc: 'NBC Universal旗下流媒体，拥有NBC、环球影业及大量体育转播内容。', cat: '流媒体/OTT', region: '海外', url: 'https://www.peacocktv.com' },
  { id: 32, icon: '🎪', name: 'Paramount+', en: 'paramountplus.com', desc: '派拉蒙旗下流媒体，CBS电视剧、派拉蒙电影及体育赛事应有尽有。', cat: '流媒体/OTT', region: '海外', url: 'https://www.paramountplus.com' },
  { id: 33, icon: '🌙', name: 'Crunchyroll', en: 'crunchyroll.com', desc: '全球最大正版动漫流媒体平台，1000+部动画，同步日本首播。', cat: '流媒体/OTT', region: '海外', url: 'https://www.crunchyroll.com' },
  { id: 34, icon: '🇯🇵', name: 'Funimation', en: 'funimation.com', desc: '专注日本动漫英语配音版权的流媒体，已并入Crunchyroll生态。', cat: '流媒体/OTT', region: '海外', url: 'https://www.funimation.com' },

  // ── 动漫 ──
  { id: 35, icon: '🌸', name: 'Bilibili', en: 'bilibili.com', desc: '国内最大ACG内容社区，弹幕文化发源地，动漫、游戏、知识类内容丰富。', cat: '动漫', region: '国内', url: 'https://www.bilibili.com' },
  { id: 36, icon: '🎠', name: '动漫之家', en: 'dmzj.com', desc: '国内知名动漫资讯及观看平台，日漫资源丰富，拥有大量二次元用户。', cat: '动漫', region: '国内', url: 'https://www.dmzj.com' },
  { id: 37, icon: '🌀', name: '樱花动漫', en: 'yhdm.tv', desc: '专注日本动漫的在线视频平台，更新速度快，弹幕互动活跃。', cat: '动漫', region: '国内', url: 'https://www.yhdm.tv' },
  { id: 38, icon: '🗾', name: 'AnimeLab', en: 'animelab.com', desc: '澳大利亚及新西兰动漫流媒体平台，已整合入Funimation。', cat: '动漫', region: '海外', url: 'https://www.animelab.com' },
  { id: 39, icon: '🔵', name: 'HIDIVE', en: 'hidive.com', desc: '正版动漫流媒体平台，提供大量珍稀老番及新番同步资源。', cat: '动漫', region: '海外', url: 'https://www.hidive.com' },
  { id: 40, icon: '🎌', name: 'Niconico', en: 'nicovideo.jp', desc: '日本最大弹幕视频网站，动漫、游戏、音乐内容丰富，是B站的鼻祖。', cat: '动漫', region: '海外', url: 'https://www.nicovideo.jp' },

  // ── 教育/学习 ──
  { id: 41, icon: '📚', name: '网易公开课', en: 'open.163.com', desc: '网易旗下教育视频平台，汇聚国内外顶尖大学公开课及TED演讲。', cat: '教育/学习', region: '国内', url: 'https://open.163.com' },
  { id: 42, icon: '🎓', name: '中国大学MOOC', en: 'icourse163.org', desc: '教育部指定在线教育平台，汇聚全国顶尖高校优质课程资源免费开放。', cat: '教育/学习', region: '国内', url: 'https://www.icourse163.org' },
  { id: 43, icon: '🏫', name: '学堂在线', en: 'xuetangx.com', desc: '清华大学发起的在线教育平台，提供名校精品课程，支持学分互认。', cat: '教育/学习', region: '国内', url: 'https://www.xuetangx.com' },
  { id: 44, icon: '💡', name: 'Khan Academy', en: 'khanacademy.org', desc: '全球著名非盈利教育平台，提供数学、科学等科目的免费视频教程。', cat: '教育/学习', region: '海外', url: 'https://www.khanacademy.org' },
  { id: 45, icon: '🎓', name: 'Coursera', en: 'coursera.org', desc: '汇聚全球顶尖大学与企业课程，提供证书及学位项目，支持审计免费学习。', cat: '教育/学习', region: '海外', url: 'https://www.coursera.org' },
  { id: 46, icon: '📖', name: 'edX', en: 'edx.org', desc: '哈佛、MIT联合创办的在线教育平台，提供全球顶尖大学免费开放课程。', cat: '教育/学习', region: '海外', url: 'https://www.edx.org' },
  { id: 47, icon: '🛠️', name: 'Udemy', en: 'udemy.com', desc: '全球最大在线课程市场，编程、设计、商业等数十万门课程，频繁打折。', cat: '教育/学习', region: '海外', url: 'https://www.udemy.com' },
  { id: 48, icon: '🎨', name: 'Skillshare', en: 'skillshare.com', desc: '创意技能学习平台，设计、摄影、音乐、写作等课程丰富，订阅制收费。', cat: '教育/学习', region: '海外', url: 'https://www.skillshare.com' },
  { id: 49, icon: '💻', name: 'LinkedIn Learning', en: 'linkedin.com/learning', desc: 'LinkedIn旗下职业技能学习平台，超2万门课程，与领英档案深度整合。', cat: '教育/学习', region: '海外', url: 'https://www.linkedin.com/learning' },
  { id: 50, icon: '🧑‍💻', name: 'MIT OpenCourseWare', en: 'ocw.mit.edu', desc: 'MIT全部课程免费开放，包含视频讲座、课件及作业，工程及理科内容最强。', cat: '教育/学习', region: '海外', url: 'https://ocw.mit.edu' },

  // ── 直播 ──
  { id: 51, icon: '🎮', name: '斗鱼', en: 'douyu.com', desc: '国内领先游戏直播平台，顶级主播云集，赛事直播、娱乐多元内容。', cat: '直播', region: '国内', url: 'https://www.douyu.com' },
  { id: 52, icon: '🐟', name: '虎牙直播', en: 'huya.com', desc: '国内主流游戏直播平台，电竞赛事资源丰富，与腾讯游戏深度合作。', cat: '直播', region: '国内', url: 'https://www.huya.com' },
  { id: 53, icon: '🔴', name: '企鹅电竞', en: 'egame.qq.com', desc: '腾讯旗下游戏直播平台，独家LOL、王者荣耀等热门电竞赛事直播。', cat: '直播', region: '国内', url: 'https://egame.qq.com' },
  { id: 54, icon: '📡', name: '映客直播', en: 'inke.cn', desc: '国内综合直播平台，以颜值秀场起家，现拓展至游戏、才艺多元内容。', cat: '直播', region: '国内', url: 'https://www.inke.cn' },
  { id: 55, icon: '🎯', name: 'Twitch', en: 'twitch.tv', desc: '全球最大游戏直播平台，日均并发观看人数超300万，电竞直播首选。', cat: '直播', region: '海外', url: 'https://www.twitch.tv' },
  { id: 56, icon: '⚡', name: 'Kick', en: 'kick.com', desc: '新兴游戏直播平台，以更高主播分成比例吸引大量顶级主播入驻。', cat: '直播', region: '海外', url: 'https://kick.com' },
  { id: 57, icon: '🎪', name: 'YouTube Live', en: 'youtube.com/live', desc: 'YouTube直播功能，无最低粉丝要求即可开播，内容多元，覆盖全球。', cat: '直播', region: '海外', url: 'https://www.youtube.com/live' },
  { id: 58, icon: '🎲', name: 'Facebook Gaming', en: 'facebook.com/gaming', desc: 'Meta旗下游戏直播平台，依托Facebook庞大社交关系网络传播直播内容。', cat: '直播', region: '海外', url: 'https://www.facebook.com/gaming' },

  // ── 体育 ──
  { id: 59, icon: '⚽', name: 'CCTV体育', en: 'sports.cctv.com', desc: '央视体育频道官网，中超、五大联赛、NBA等重大赛事直播与点播。', cat: '体育', region: '国内', url: 'https://sports.cctv.com' },
  { id: 60, icon: '🏀', name: '腾讯体育', en: 'sports.qq.com', desc: '腾讯旗下体育平台，拥有NBA官方独家直播权及CBA、国足等赛事版权。', cat: '体育', region: '国内', url: 'https://sports.qq.com' },
  { id: 61, icon: '🎽', name: '懒熊体育', en: 'lanxiongsports.com', desc: '专注体育产业的内容平台，深度报道赛事、商业及创业动态。', cat: '体育', region: '国内', url: 'https://www.lanxiongsports.com' },
  { id: 62, icon: '🏆', name: 'ESPN', en: 'espn.com', desc: '全球最大体育媒体，美国四大职业联赛、世界杯等顶级赛事全覆盖。', cat: '体育', region: '海外', url: 'https://www.espn.com' },
  { id: 63, icon: '🌍', name: 'DAZN', en: 'dazn.com', desc: '全球体育流媒体订阅平台，覆盖拳击、足球、F1等多项运动赛事。', cat: '体育', region: '海外', url: 'https://www.dazn.com' },
  { id: 64, icon: '🎾', name: 'FloSports', en: 'flosports.tv', desc: '美国体育流媒体平台，专注摔跤、田径、体操等小众运动赛事直播。', cat: '体育', region: '海外', url: 'https://www.flosports.tv' },

  // ── 新闻/纪录片 ──
  { id: 65, icon: '📰', name: '凤凰视频', en: 'v.ifeng.com', desc: '凤凰网旗下视频平台，资讯、财经、纪录片内容权威，港台内容资源丰富。', cat: '新闻/纪录片', region: '国内', url: 'https://v.ifeng.com' },
  { id: 66, icon: '📡', name: '新华网视频', en: 'video.xinhuanet.com', desc: '新华社官方视频平台，权威新闻报道及政经内容，原创视频内容丰富。', cat: '新闻/纪录片', region: '国内', url: 'https://video.xinhuanet.com' },
  { id: 67, icon: '🌏', name: '人民网视频', en: 'tv.people.com.cn', desc: '人民日报旗下视频平台，时政新闻、评论及纪录片，权威性极高。', cat: '新闻/纪录片', region: '国内', url: 'https://tv.people.com.cn' },
  { id: 68, icon: '🎙️', name: 'BBC iPlayer', en: 'bbc.co.uk/iplayer', desc: '英国广播公司流媒体平台，高质量纪录片、新闻节目举世公认。', cat: '新闻/纪录片', region: '海外', url: 'https://www.bbc.co.uk/iplayer' },
  { id: 69, icon: '🦁', name: 'National Geographic', en: 'natgeo.com', desc: '国家地理官方视频，顶级自然、科学、历史纪录片，画质精美内容深度。', cat: '新闻/纪录片', region: '海外', url: 'https://www.nationalgeographic.com/video' },
  { id: 70, icon: '🌐', name: 'Al Jazeera', en: 'aljazeera.com', desc: '卡塔尔半岛电视台，提供中东及全球新闻视频，英语频道24小时直播。', cat: '新闻/纪录片', region: '海外', url: 'https://www.aljazeera.com' },
  { id: 71, icon: '📺', name: 'CNN', en: 'cnn.com/video', desc: '美国CNN电视台官网视频频道，突发新闻、深度报道及特别节目点播。', cat: '新闻/纪录片', region: '海外', url: 'https://www.cnn.com/video' },
  { id: 72, icon: '🦅', name: 'PBS', en: 'pbs.org', desc: '美国公共广播公司，以高品质纪录片、教育节目和独立新闻著称。', cat: '新闻/纪录片', region: '海外', url: 'https://www.pbs.org/video' },

  // ── 音乐视频 ──
  { id: 73, icon: '🎵', name: 'MV热', en: 'mvr.cn', desc: '国内专业MV视频平台，华语流行、K-pop等各类音乐视频汇聚。', cat: '音乐视频', region: '国内', url: 'https://www.mvr.cn' },
  { id: 74, icon: '🎸', name: 'QQ音乐视频', en: 'y.qq.com', desc: '腾讯音乐旗下，正版MV、演唱会直播及音乐现场合集，海量资源。', cat: '音乐视频', region: '国内', url: 'https://y.qq.com/n/ryqq/mv' },
  { id: 75, icon: '🎤', name: '网易云音乐视频', en: 'music.163.com', desc: '网易云音乐视频功能，正版MV、独家现场及音乐纪录片内容丰富。', cat: '音乐视频', region: '国内', url: 'https://music.163.com/#/mv' },
  { id: 76, icon: '🎹', name: 'VEVO', en: 'vevo.com', desc: '全球最大正版MV平台，与主要唱片公司合作，高清官方MV应有尽有。', cat: '音乐视频', region: '海外', url: 'https://www.vevo.com' },
  { id: 77, icon: '🎧', name: 'Spotify Video', en: 'spotify.com', desc: 'Spotify平台的视频播客及MV功能，与音频内容深度整合。', cat: '音乐视频', region: '海外', url: 'https://www.spotify.com' },
  { id: 78, icon: '🎼', name: 'MTV', en: 'mtv.com', desc: '美国MTV频道官网，流行音乐视频、排行榜及明星真人秀内容。', cat: '音乐视频', region: '海外', url: 'https://www.mtv.com/video' },

  // ── 儿童 ──
  { id: 79, icon: '🧸', name: '优酷少儿', en: 'youku.com/children', desc: '优酷旗下儿童内容专区，国产动画、国际引进节目，安全绿色内容环境。', cat: '儿童', region: '国内', url: 'https://youku.com/channel/webchilden' },
  { id: 80, icon: '🎠', name: '央视少儿', en: 'cctvkids.com', desc: '中央电视台少儿频道官网，精品国产动画、益智节目及儿歌视频。', cat: '儿童', region: '国内', url: 'https://www.cctvkids.com' },
  { id: 81, icon: '🌈', name: 'YouTube Kids', en: 'youtubekids.com', desc: 'YouTube专为儿童设计的安全版本，内容经过筛选，支持家长监控。', cat: '儿童', region: '海外', url: 'https://www.youtubekids.com' },
  { id: 82, icon: '🦁', name: 'Nick Jr.', en: 'nickjr.com', desc: '美国尼克国际儿童频道旗下低幼内容平台，小猪佩奇、汪汪队等热门IP。', cat: '儿童', region: '海外', url: 'https://www.nickjr.com' },
  { id: 83, icon: '🧩', name: 'PBS Kids', en: 'pbskids.org', desc: '美国公共广播专为儿童打造的平台，寓教于乐的动画节目，完全免费。', cat: '儿童', region: '海外', url: 'https://pbskids.org/video' },
  { id: 84, icon: '🌟', name: 'Disney Junior', en: 'disneyjunior.com', desc: '迪士尼专为2-7岁幼儿设计的频道，冰雪奇缘、米老鼠等经典IP内容。', cat: '儿童', region: '海外', url: 'https://www.disneyplus.com/brand/disney-junior' },

  // ── 电影/艺术 ──
  { id: 85, icon: '🎞️', name: 'Mubi', en: 'mubi.com', desc: '专注艺术院线与经典电影的策展型流媒体平台，每日推送一部精选佳作。', cat: '电影/艺术', region: '海外', url: 'https://mubi.com' },
  { id: 86, icon: '🎭', name: 'Criterion Channel', en: 'criterionchannel.com', desc: '标准收藏公司旗下流媒体，专门收录艺术电影与大师作品，是影迷圣地。', cat: '电影/艺术', region: '海外', url: 'https://www.criterionchannel.com' },
  { id: 87, icon: '🎬', name: 'Tubi', en: 'tubitv.com', desc: '美国最大免费流媒体平台，广告支持，超2万部电影和剧集，无需订阅。', cat: '电影/艺术', region: '海外', url: 'https://tubitv.com' },
  { id: 88, icon: '🌸', name: 'Pluto TV', en: 'pluto.tv', desc: 'ViacomCBS旗下免费直播+点播平台，250+频道，完全免费无需注册。', cat: '电影/艺术', region: '海外', url: 'https://pluto.tv' },

  // ── 科技/创作 ──
  { id: 89, icon: '🛸', name: 'TED', en: 'ted.com', desc: '全球顶尖思想演讲平台，科技、娱乐、设计等领域大咖分享前沿见解。', cat: '科技/创作', region: '海外', url: 'https://www.ted.com/talks' },
  { id: 90, icon: '🤖', name: 'Nebula', en: 'nebula.tv', desc: '由头部YouTube创作者共同创办的优质内容订阅平台，独家深度内容。', cat: '科技/创作', region: '海外', url: 'https://nebula.tv' },
  { id: 91, icon: '🎨', name: 'ArtStation', en: 'artstation.com', desc: '顶尖数字艺术家作品展示与学习平台，含大量游戏、影视概念艺术视频教程。', cat: '科技/创作', region: '海外', url: 'https://www.artstation.com/learning' },
  { id: 92, icon: '📐', name: 'CG Cookie', en: 'cgcookie.com', desc: '专注Blender及3D创作的视频教程平台，从入门到进阶系统课程完整。', cat: '科技/创作', region: '海外', url: 'https://cgcookie.com' },
  { id: 93, icon: '🎥', name: '哔哩哔哩创作中心', en: 'member.bilibili.com', desc: 'B站UP主创作及数据分析平台，国内最具影响力的UGC创作生态之一。', cat: '科技/创作', region: '国内', url: 'https://member.bilibili.com' },

  // ── 成人/免费电视 ──
  { id: 94, icon: '📡', name: 'ABC', en: 'abc.com', desc: '美国广播公司官网，热门剧集及新闻节目在线免费收看。', cat: '免费电视', region: '海外', url: 'https://abc.com/watch-abc-free' },
  { id: 95, icon: '🔵', name: 'NBC', en: 'nbc.com', desc: '美国全国广播公司官网，热门喜剧、剧情、真人秀节目免费收看。', cat: '免费电视', region: '海外', url: 'https://www.nbc.com/watch' },
  { id: 96, icon: '🌐', name: 'Crackle', en: 'crackle.com', desc: '索尼旗下免费流媒体，好莱坞电影及原创剧集，广告支持完全免费。', cat: '免费电视', region: '海外', url: 'https://www.crackle.com' },
  { id: 97, icon: '🏠', name: 'Kanopy', en: 'kanopy.com', desc: '通过图书馆账号免费访问的精品流媒体，大量艺术电影与纪录片资源。', cat: '免费电视', region: '海外', url: 'https://www.kanopy.com' },
  { id: 98, icon: '📺', name: '广东综合频道', en: 'gdtv.com.cn', desc: '广东广播电视台官方平台，粤语及普通话节目直播与点播。', cat: '免费电视', region: '国内', url: 'https://www.gdtv.com.cn' },

  // ── 旅行/美食 ──
  { id: 99, icon: '✈️', name: '去哪儿视频', en: 'travel.qunar.com', desc: '去哪儿旅行平台的视频内容，目的地攻略、景点实拍及旅游达人vlog。', cat: '旅行/美食', region: '国内', url: 'https://travel.qunar.com' },
  { id: 100, icon: '🍜', name: '下厨房视频', en: 'xiachufang.com', desc: '国内知名美食社区的视频频道，家常菜、烘焙教程及美食探店内容。', cat: '旅行/美食', region: '国内', url: 'https://www.xiachufang.com/video' },
  { id: 101, icon: '🌍', name: 'Travel Channel', en: 'travelchannel.com', desc: '美国旅游频道官网，全球旅行目的地视频、美食探店及探险节目。', cat: '旅行/美食', region: '海外', url: 'https://www.travelchannel.com/video' },
  { id: 102, icon: '🍳', name: 'Tasty', en: 'tasty.co', desc: 'BuzzFeed旗下美食视频品牌，俯拍快速食谱视频风靡全球社交媒体。', cat: '旅行/美食', region: '海外', url: 'https://tasty.co/videos' },
  { id: 103, icon: '🏝️', name: 'Food Network', en: 'foodnetwork.com', desc: '美国美食频道官网，明星厨师烹饪节目、餐厅探访及美食比赛直播。', cat: '旅行/美食', region: '海外', url: 'https://www.foodnetwork.com/videos' },

  // ── VR/360 ──
  { id: 104, icon: '🥽', name: '爱奇艺VR', en: 'vr.iqiyi.com', desc: '爱奇艺旗下VR内容平台，提供沉浸式360°视频及VR电影体验。', cat: 'VR/360°', region: '国内', url: 'https://vr.iqiyi.com' },
  { id: 105, icon: '🌐', name: 'YouTube VR', en: 'youtube.com/vr', desc: 'YouTube 360°及VR内容专区，支持Google Cardboard、Daydream设备播放。', cat: 'VR/360°', region: '海外', url: 'https://www.youtube.com/channel/UCzWQYUVCpZqtN93H8RR44Qw' },
  { id: 106, icon: '🎭', name: 'Oculus TV', en: 'meta.com/experiences', desc: 'Meta Quest平台VR影院，支持各类主流流媒体App的VR沉浸式观看。', cat: 'VR/360°', region: '海外', url: 'https://www.meta.com/experiences/oculus-tv' },

  // ── 垂直/其他 ──
  { id: 107, icon: '🐕', name: '宠物视频(抖音)', en: 'douyin.com', desc: '抖音宠物视频合集，猫猫狗狗萌宠内容，治愈系短视频代表。', cat: '垂直/特色', region: '国内', url: 'https://www.douyin.com/search/宠物' },
  { id: 108, icon: '💪', name: 'Keep视频', en: 'keep.com', desc: '国内知名运动健身App的教学视频库，瑜伽、跑步、力量训练应有尽有。', cat: '垂直/特色', region: '国内', url: 'https://www.keep.com/video' },
  { id: 109, icon: '🐾', name: 'The Dodo', en: 'thedodo.com', desc: '全球最大动物与宠物视频媒体，感人治愈向内容，Facebook播放量惊人。', cat: '垂直/特色', region: '海外', url: 'https://www.thedodo.com' },
  { id: 110, icon: '😂', name: 'FailArmy', en: 'failarmy.com', desc: '专注搞笑失误和意外视频的频道，UGC搞笑内容合辑，轻松娱乐首选。', cat: '垂直/特色', region: '海外', url: 'https://www.failarmy.com' },
]

const categories = ['全部', '综合视频', '短视频', '流媒体/OTT', '动漫', '教育/学习', '直播', '体育', '新闻/纪录片', '音乐视频', '儿童', '电影/艺术', '科技/创作', '免费电视', '旅行/美食', 'VR/360°', '垂直/特色']

const searchQuery = ref('')
const currentFilter = ref('全部')
const currentPage = ref(1)
const pageSize = 30

const filteredList = computed(() => {
  let list = allSites
  if (currentFilter.value !== '全部') {
    list = list.filter(s => s.cat === currentFilter.value)
  }
  if (searchQuery.value.trim()) {
    const kw = searchQuery.value.toLowerCase()
    list = list.filter(s =>
      s.name.toLowerCase().includes(kw) ||
      s.desc.toLowerCase().includes(kw) ||
      s.en.toLowerCase().includes(kw) ||
      s.cat.includes(kw)
    )
  }
  return list
})

const filteredTotal = computed(() => filteredList.value.length)
const totalSites = computed(() => allSites.length)

const pagedList = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredList.value.slice(start, start + pageSize)
})

function setFilter(cat: string) {
  currentFilter.value = cat
  currentPage.value = 1
}

function onPageChange(page: number) {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

let searchTimer: ReturnType<typeof setTimeout> | null = null
function onSearch() {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => { currentPage.value = 1 }, 300)
}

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

.header-inner { max-width: 1400px; margin: 0 auto; }

.eyebrow {
  font-family: 'Syne', sans-serif;
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: #ff5050;
  margin-bottom: 16px;
}

h1 {
  font-family: 'Syne', sans-serif;
  font-size: clamp(32px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -2px;
  background: linear-gradient(135deg, #e8e8f0 0%, #ff5050 60%, #ff9a3c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 16px;
}

.subtitle { color: #6b6b88; font-size: 15px; max-width: 500px; }

.stats-bar {
  display: flex;
  gap: 40px;
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid #2a2a3d;
}

.stat { display: flex; flex-direction: column; gap: 4px; }
.stat-num {
  font-family: 'Syne', sans-serif;
  font-size: 28px;
  font-weight: 700;
  color: #ff5050;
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

input[type='search']::placeholder { color: #6b6b88; }
input[type='search']:focus { border-color: #ff5050; }

.filters { display: flex; gap: 8px; flex-wrap: wrap; }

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

.filter-btn:hover { border-color: #ff5050; color: #ff5050; }
.filter-btn.active { background: #ff5050; border-color: #ff5050; color: #fff; }

.count-badge {
  margin-left: auto;
  font-family: 'Syne', sans-serif;
  font-size: 13px;
  color: #6b6b88;
}
.count-badge span { color: #ff5050; font-weight: 700; }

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
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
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
  border-color: #ff5050;
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(255, 80, 80, 0.2);
}
.card:hover::before { opacity: 0.05; }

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

.card-en { font-size: 11px; color: #6b6b88; letter-spacing: 0.5px; }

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
  background: rgba(255, 80, 80, 0.1);
  color: #ff5050;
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
  background: #ff9a3c;
  margin-left: auto;
  box-shadow: 0 0 6px #ff9a3c;
}

.no-results {
  grid-column: 1/-1;
  text-align: center;
  padding: 80px 40px;
  color: #6b6b88;
}
.no-results .big { font-size: 48px; margin-bottom: 12px; }

.pagination-wrap {
  display: flex;
  justify-content: center;
  margin-top: 48px;
}

:deep(.ant-pagination) { font-family: 'Noto Sans SC', sans-serif; }
:deep(.ant-pagination .ant-pagination-item) { background: #12121a; border-color: #2a2a3d; }
:deep(.ant-pagination .ant-pagination-item a) { color: #9999b8; }
:deep(.ant-pagination .ant-pagination-item:hover),
:deep(.ant-pagination .ant-pagination-item-active) { border-color: #ff5050 !important; }
:deep(.ant-pagination .ant-pagination-item-active a),
:deep(.ant-pagination .ant-pagination-item:hover a) { color: #ff5050; }
:deep(.ant-pagination .ant-pagination-prev button),
:deep(.ant-pagination .ant-pagination-next button) { background: #12121a; border-color: #2a2a3d; color: #9999b8; }
:deep(.ant-pagination .ant-pagination-prev:hover button),
:deep(.ant-pagination .ant-pagination-next:hover button) { border-color: #ff5050; color: #ff5050; }
:deep(.ant-pagination .ant-pagination-options-quick-jumper) { color: #6b6b88; }
:deep(.ant-pagination .ant-pagination-options-quick-jumper input) { background: #12121a; border-color: #2a2a3d; color: #e8e8f0; }
:deep(.ant-pagination .ant-pagination-total-text) { color: #6b6b88; }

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
  header, .controls, main { padding-left: 16px; padding-right: 16px; }
  .grid { grid-template-columns: 1fr; }
  .stats-bar { gap: 24px; }
}
</style>
