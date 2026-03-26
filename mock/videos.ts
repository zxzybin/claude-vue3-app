import { MockMethod } from 'vite-plugin-mock'

// 视频平台数据
const videosData = [
  // ── 综合视频（国内）──
  {
    id: 1,
    icon: '📺',
    name: '爱奇艺',
    en: 'iqiyi.com',
    desc: '国内领先的在线视频平台，拥有大量正版电影、电视剧、综艺节目及自制内容。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.iqiyi.com'
  },
  {
    id: 2,
    icon: '▶️',
    name: '优酷',
    en: 'youku.com',
    desc: '阿里旗下视频平台，提供影视、综艺、纪录片等多元内容，国内三大视频平台之一。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.youku.com'
  },
  {
    id: 3,
    icon: '🎭',
    name: '腾讯视频',
    en: 'v.qq.com',
    desc: '腾讯旗下视频平台，正版高清影视资源丰富，独家院线及热播剧集众多。',
    cat: '综合视频',
    region: '国内',
    url: 'https://v.qq.com'
  },
  {
    id: 4,
    icon: '🌊',
    name: '芒果TV',
    en: 'mgtv.com',
    desc: '湖南广播电视台旗下平台，以综艺节目见长，独播大量湖南卫视内容。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.mgtv.com'
  },
  {
    id: 5,
    icon: '🎬',
    name: '搜狐视频',
    en: 'tv.sohu.com',
    desc: '搜狐旗下视频平台，提供影视剧、综艺、纪录片等，部分内容免费观看。',
    cat: '综合视频',
    region: '国内',
    url: 'https://tv.sohu.com'
  },
  {
    id: 6,
    icon: '🎞️',
    name: '乐视视频',
    en: 'le.com',
    desc: '乐视网旗下视频平台，提供电影、电视剧等多类型正版内容。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.le.com'
  },
  {
    id: 7,
    icon: '📡',
    name: '央视网',
    en: 'cctv.com',
    desc: '中央电视台官方网络平台，提供新闻、综艺、纪录片等权威内容直播与点播。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.cctv.com'
  },
  {
    id: 8,
    icon: '🎥',
    name: '1905电影网',
    en: '1905.com',
    desc: '专注中国电影的网络平台，收录大量华语经典老片及新片点播资源。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.1905.com'
  },
  {
    id: 9,
    icon: '🍿',
    name: '风行视频',
    en: 'fun.tv',
    desc: '正版高清视频平台，以影视资源为主，支持多端播放。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.fun.tv'
  },
  {
    id: 10,
    icon: '🌟',
    name: '华数TV',
    en: 'wasu.cn',
    desc: '华数传媒旗下视频平台，提供正版影视及直播内容，覆盖多种终端。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.wasu.cn'
  },
  // ── 综合视频（海外）──
  {
    id: 11,
    icon: '▶️',
    name: 'YouTube',
    en: 'youtube.com',
    desc: '全球最大视频平台，每分钟上传500小时内容，覆盖几乎所有话题与语言。',
    cat: '综合视频',
    region: '海外',
    url: 'https://www.youtube.com'
  },
  {
    id: 12,
    icon: '🎬',
    name: 'Vimeo',
    en: 'vimeo.com',
    desc: '专注高质量创意视频的平台，深受导演、设计师和艺术家喜爱。',
    cat: '综合视频',
    region: '海外',
    url: 'https://vimeo.com'
  },
  {
    id: 13,
    icon: '📹',
    name: 'Dailymotion',
    en: 'dailymotion.com',
    desc: '法国视频平台，拥有大量新闻、体育、娱乐内容，全球用户覆盖广泛。',
    cat: '综合视频',
    region: '海外',
    url: 'https://www.dailymotion.com'
  },
  {
    id: 14,
    icon: '🎞️',
    name: 'Rumble',
    en: 'rumble.com',
    desc: '加拿大视频平台，以独立内容创作者为主，标榜言论自由，近年增长迅速。',
    cat: '综合视频',
    region: '海外',
    url: 'https://rumble.com'
  },
  {
    id: 15,
    icon: '🌐',
    name: 'Odysee',
    en: 'odysee.com',
    desc: '基于区块链技术的去中心化视频平台，内容创作者可获得加密货币奖励。',
    cat: '综合视频',
    region: '海外',
    url: 'https://odysee.com'
  },
  {
    id: 16,
    icon: '📺',
    name: 'Veoh',
    en: 'veoh.com',
    desc: '老牌视频平台，支持长视频上传，电影、电视节目内容丰富。',
    cat: '综合视频',
    region: '海外',
    url: 'https://www.veoh.com'
  },
  // ── 短视频 ──
  {
    id: 17,
    icon: '🎵',
    name: '抖音',
    en: 'douyin.com',
    desc: '字节跳动旗下短视频平台，日活超6亿，算法推荐精准，引领短视频潮流。',
    cat: '短视频',
    region: '国内',
    url: 'https://www.douyin.com'
  },
  {
    id: 18,
    icon: '🙈',
    name: '快手',
    en: 'kuaishou.com',
    desc: '主打真实记录生活的短视频平台，用户群体广泛，直播电商能力强劲。',
    cat: '短视频',
    region: '国内',
    url: 'https://www.kuaishou.com'
  },
  {
    id: 19,
    icon: '🎪',
    name: '微视',
    en: 'weishi.qq.com',
    desc: '腾讯旗下短视频平台，与微信、QQ深度整合，支持内容一键分享。',
    cat: '短视频',
    region: '国内',
    url: 'https://weishi.qq.com'
  },
  {
    id: 20,
    icon: '🎭',
    name: 'TikTok',
    en: 'tiktok.com',
    desc: '抖音国际版，全球下载量最高的应用之一，风靡150+个国家和地区。',
    cat: '短视频',
    region: '海外',
    url: 'https://www.tiktok.com'
  },
  {
    id: 21,
    icon: '📸',
    name: 'Instagram Reels',
    en: 'instagram.com',
    desc: 'Meta旗下图片社交平台的短视频功能，与Stories深度整合，内容精致。',
    cat: '短视频',
    region: '海外',
    url: 'https://www.instagram.com/reels'
  },
  {
    id: 22,
    icon: '👻',
    name: 'Snapchat',
    en: 'snapchat.com',
    desc: '阅后即焚短视频社交平台，AR滤镜技术领先，深受年轻用户喜爱。',
    cat: '短视频',
    region: '海外',
    url: 'https://www.snapchat.com'
  },
  {
    id: 23,
    icon: '🔮',
    name: 'Triller',
    en: 'triller.co',
    desc: '美国音乐短视频平台，以AI辅助视频创作为特色，与众多音乐人合作。',
    cat: '短视频',
    region: '海外',
    url: 'https://triller.co'
  },
  {
    id: 24,
    icon: '🎶',
    name: 'Likee',
    en: 'likee.video',
    desc: '新加坡短视频平台，特效功能丰富，在东南亚及中东地区用户众多。',
    cat: '短视频',
    region: '海外',
    url: 'https://likee.video'
  },
  // ── 流媒体/OTT ──
  {
    id: 25,
    icon: '🎬',
    name: 'Netflix',
    en: 'netflix.com',
    desc: '全球最大流媒体平台，拥有大量自制剧、电影，覆盖190+国家地区。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.netflix.com'
  },
  {
    id: 26,
    icon: '⭐',
    name: 'Disney+',
    en: 'disneyplus.com',
    desc: '迪士尼旗下流媒体，涵盖漫威、星球大战、皮克斯等顶级IP内容。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.disneyplus.com'
  },
  {
    id: 27,
    icon: '🌀',
    name: 'HBO Max',
    en: 'max.com',
    desc: 'Warner Bros. Discovery旗下Max平台，HBO精品剧、DC电影、华纳院线资源。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.max.com'
  },
  {
    id: 28,
    icon: '🔥',
    name: 'Hulu',
    en: 'hulu.com',
    desc: '美国流媒体服务，提供当季热播剧次日更新，兼有直播电视功能。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.hulu.com'
  },
  {
    id: 29,
    icon: '🎭',
    name: 'Apple TV+',
    en: 'tv.apple.com',
    desc: '苹果出品流媒体，自制内容品质极高，屡获奥斯卡及艾美奖提名。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://tv.apple.com'
  },
  {
    id: 30,
    icon: '📦',
    name: 'Amazon Prime Video',
    en: 'primevideo.com',
    desc: '亚马逊Prime会员视频服务，自制剧《指环王》《权力的游戏》前传备受关注。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.primevideo.com'
  },
  {
    id: 31,
    icon: '🦚',
    name: 'Peacock',
    en: 'peacocktv.com',
    desc: 'NBC Universal旗下流媒体，拥有NBC、环球影业及大量体育转播内容。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.peacocktv.com'
  },
  {
    id: 32,
    icon: '🎪',
    name: 'Paramount+',
    en: 'paramountplus.com',
    desc: '派拉蒙旗下流媒体，CBS电视剧、派拉蒙电影及体育赛事应有尽有。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.paramountplus.com'
  },
  {
    id: 33,
    icon: '🌙',
    name: 'Crunchyroll',
    en: 'crunchyroll.com',
    desc: '全球最大正版动漫流媒体平台，1000+部动画，同步日本首播。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.crunchyroll.com'
  },
  {
    id: 34,
    icon: '🇯🇵',
    name: 'Funimation',
    en: 'funimation.com',
    desc: '专注日本动漫英语配音版权的流媒体，已并入Crunchyroll生态。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.funimation.com'
  },
  // ── 动漫 ──
  {
    id: 35,
    icon: '🌸',
    name: 'Bilibili',
    en: 'bilibili.com',
    desc: '国内最大ACG内容社区，弹幕文化发源地，动漫、游戏、知识类内容丰富。',
    cat: '动漫',
    region: '国内',
    url: 'https://www.bilibili.com'
  },
  {
    id: 36,
    icon: '🎠',
    name: '动漫之家',
    en: 'dmzj.com',
    desc: '国内知名动漫资讯及观看平台，日漫资源丰富，拥有大量二次元用户。',
    cat: '动漫',
    region: '国内',
    url: 'https://www.dmzj.com'
  },
  {
    id: 37,
    icon: '🌀',
    name: '樱花动漫',
    en: 'yhdm.tv',
    desc: '专注日本动漫的在线视频平台，更新速度快，弹幕互动活跃。',
    cat: '动漫',
    region: '国内',
    url: 'https://www.yhdm.tv'
  },
  {
    id: 38,
    icon: '🗾',
    name: 'AnimeLab',
    en: 'animelab.com',
    desc: '澳大利亚及新西兰动漫流媒体平台，已整合入Funimation。',
    cat: '动漫',
    region: '海外',
    url: 'https://www.animelab.com'
  },
  {
    id: 39,
    icon: '🔵',
    name: 'HIDIVE',
    en: 'hidive.com',
    desc: '正版动漫流媒体平台，提供大量珍稀老番及新番同步资源。',
    cat: '动漫',
    region: '海外',
    url: 'https://www.hidive.com'
  },
  {
    id: 40,
    icon: '🎌',
    name: 'Niconico',
    en: 'nicovideo.jp',
    desc: '日本最大弹幕视频网站，动漫、游戏、音乐内容丰富，是B站的鼻祖。',
    cat: '动漫',
    region: '海外',
    url: 'https://www.nicovideo.jp'
  },
  // ── 教育/学习 ──
  {
    id: 41,
    icon: '📚',
    name: '网易公开课',
    en: 'open.163.com',
    desc: '网易旗下教育视频平台，汇聚国内外顶尖大学公开课及TED演讲。',
    cat: '教育/学习',
    region: '国内',
    url: 'https://open.163.com'
  },
  {
    id: 42,
    icon: '🎓',
    name: '中国大学MOOC',
    en: 'icourse163.org',
    desc: '教育部指定在线教育平台，汇聚全国顶尖高校优质课程资源免费开放。',
    cat: '教育/学习',
    region: '国内',
    url: 'https://www.icourse163.org'
  },
  {
    id: 43,
    icon: '🏫',
    name: '学堂在线',
    en: 'xuetangx.com',
    desc: '清华大学发起的在线教育平台，提供名校精品课程，支持学分互认。',
    cat: '教育/学习',
    region: '国内',
    url: 'https://www.xuetangx.com'
  },
  {
    id: 44,
    icon: '💡',
    name: 'Khan Academy',
    en: 'khanacademy.org',
    desc: '全球著名非盈利教育平台，提供数学、科学等科目的免费视频教程。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.khanacademy.org'
  },
  {
    id: 45,
    icon: '🎓',
    name: 'Coursera',
    en: 'coursera.org',
    desc: '汇聚全球顶尖大学与企业课程，提供证书及学位项目，支持审计免费学习。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.coursera.org'
  },
  {
    id: 46,
    icon: '📖',
    name: 'edX',
    en: 'edx.org',
    desc: '哈佛、MIT联合创办的在线教育平台，提供全球顶尖大学免费开放课程。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.edx.org'
  },
  {
    id: 47,
    icon: '🛠️',
    name: 'Udemy',
    en: 'udemy.com',
    desc: '全球最大在线课程市场，编程、设计、商业等数十万门课程，频繁打折。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.udemy.com'
  },
  {
    id: 48,
    icon: '🎨',
    name: 'Skillshare',
    en: 'skillshare.com',
    desc: '创意技能学习平台，设计、摄影、音乐、写作等课程丰富，订阅制收费。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.skillshare.com'
  },
  {
    id: 49,
    icon: '💻',
    name: 'LinkedIn Learning',
    en: 'linkedin.com/learning',
    desc: 'LinkedIn旗下职业技能学习平台，超2万门课程，与领英档案深度整合。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.linkedin.com/learning'
  },
  {
    id: 50,
    icon: '🧑‍💻',
    name: 'MIT OpenCourseWare',
    en: 'ocw.mit.edu',
    desc: 'MIT全部课程免费开放，包含视频讲座、课件及作业，工程及理科内容最强。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://ocw.mit.edu'
  },
  // ── 直播 ──
  {
    id: 51,
    icon: '🎮',
    name: '斗鱼',
    en: 'douyu.com',
    desc: '国内领先游戏直播平台，顶级主播云集，赛事直播、娱乐多元内容。',
    cat: '直播',
    region: '国内',
    url: 'https://www.douyu.com'
  },
  {
    id: 52,
    icon: '🐟',
    name: '虎牙直播',
    en: 'huya.com',
    desc: '国内主流游戏直播平台，电竞赛事资源丰富，与腾讯游戏深度合作。',
    cat: '直播',
    region: '国内',
    url: 'https://www.huya.com'
  },
  {
    id: 53,
    icon: '🔴',
    name: '企鹅电竞',
    en: 'egame.qq.com',
    desc: '腾讯旗下游戏直播平台，独家LOL、王者荣耀等热门电竞赛事直播。',
    cat: '直播',
    region: '国内',
    url: 'https://egame.qq.com'
  },
  {
    id: 54,
    icon: '📡',
    name: '映客直播',
    en: 'inke.cn',
    desc: '国内综合直播平台，以颜值秀场起家，现拓展至游戏、才艺多元内容。',
    cat: '直播',
    region: '国内',
    url: 'https://www.inke.cn'
  },
  {
    id: 55,
    icon: '🎯',
    name: 'Twitch',
    en: 'twitch.tv',
    desc: '全球最大游戏直播平台，日均并发观看人数超300万，电竞直播首选。',
    cat: '直播',
    region: '海外',
    url: 'https://www.twitch.tv'
  },
  {
    id: 56,
    icon: '⚡',
    name: 'Kick',
    en: 'kick.com',
    desc: '新兴游戏直播平台，以更高主播分成比例吸引大量顶级主播入驻。',
    cat: '直播',
    region: '海外',
    url: 'https://kick.com'
  },
  {
    id: 57,
    icon: '🎪',
    name: 'YouTube Live',
    en: 'youtube.com/live',
    desc: 'YouTube直播功能，无最低粉丝要求即可开播，内容多元，覆盖全球。',
    cat: '直播',
    region: '海外',
    url: 'https://www.youtube.com/live'
  },
  {
    id: 58,
    icon: '🎲',
    name: 'Facebook Gaming',
    en: 'facebook.com/gaming',
    desc: 'Meta旗下游戏直播平台，依托Facebook庞大社交关系网络传播直播内容。',
    cat: '直播',
    region: '海外',
    url: 'https://www.facebook.com/gaming'
  },
  // ── 体育 ──
  {
    id: 59,
    icon: '⚽',
    name: 'CCTV体育',
    en: 'sports.cctv.com',
    desc: '央视体育频道官网，中超、五大联赛、NBA等重大赛事直播与点播。',
    cat: '体育',
    region: '国内',
    url: 'https://sports.cctv.com'
  },
  {
    id: 60,
    icon: '🏀',
    name: '腾讯体育',
    en: 'sports.qq.com',
    desc: '腾讯旗下体育平台，拥有NBA官方独家直播权及CBA、国足等赛事版权。',
    cat: '体育',
    region: '国内',
    url: 'https://sports.qq.com'
  },
  {
    id: 61,
    icon: '🎽',
    name: '懒熊体育',
    en: 'lanxiongsports.com',
    desc: '专注体育产业的内容平台，深度报道赛事、商业及创业动态。',
    cat: '体育',
    region: '国内',
    url: 'https://www.lanxiongsports.com'
  },
  {
    id: 62,
    icon: '🏆',
    name: 'ESPN',
    en: 'espn.com',
    desc: '全球最大体育媒体，美国四大职业联赛、世界杯等顶级赛事全覆盖。',
    cat: '体育',
    region: '海外',
    url: 'https://www.espn.com'
  },
  {
    id: 63,
    icon: '🌍',
    name: 'DAZN',
    en: 'dazn.com',
    desc: '全球体育流媒体订阅平台，覆盖拳击、足球、F1等多项运动赛事。',
    cat: '体育',
    region: '海外',
    url: 'https://www.dazn.com'
  },
  {
    id: 64,
    icon: '🎾',
    name: 'FloSports',
    en: 'flosports.tv',
    desc: '美国体育流媒体平台，专注摔跤、田径、体操等小众运动赛事直播。',
    cat: '体育',
    region: '海外',
    url: 'https://www.flosports.tv'
  },
  // ── 新闻/纪录片 ──
  {
    id: 65,
    icon: '📰',
    name: '凤凰视频',
    en: 'v.ifeng.com',
    desc: '凤凰网旗下视频平台，资讯、财经、纪录片内容权威，港台内容资源丰富。',
    cat: '新闻/纪录片',
    region: '国内',
    url: 'https://v.ifeng.com'
  },
  {
    id: 66,
    icon: '📡',
    name: '新华网视频',
    en: 'video.xinhuanet.com',
    desc: '新华社官方视频平台，权威新闻报道及政经内容，原创视频内容丰富。',
    cat: '新闻/纪录片',
    region: '国内',
    url: 'https://video.xinhuanet.com'
  },
  {
    id: 67,
    icon: '🌏',
    name: '人民网视频',
    en: 'tv.people.com.cn',
    desc: '人民日报旗下视频平台，时政新闻、评论及纪录片，权威性极高。',
    cat: '新闻/纪录片',
    region: '国内',
    url: 'https://tv.people.com.cn'
  },
  {
    id: 68,
    icon: '🎙️',
    name: 'BBC iPlayer',
    en: 'bbc.co.uk/iplayer',
    desc: '英国广播公司流媒体平台，高质量纪录片、新闻节目举世公认。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.bbc.co.uk/iplayer'
  },
  {
    id: 69,
    icon: '🦁',
    name: 'National Geographic',
    en: 'natgeo.com',
    desc: '国家地理官方视频，顶级自然、科学、历史纪录片，画质精美内容深度。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.nationalgeographic.com/video'
  },
  {
    id: 70,
    icon: '🌐',
    name: 'Al Jazeera',
    en: 'aljazeera.com',
    desc: '卡塔尔半岛电视台，提供中东及全球新闻视频，英语频道24小时直播。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.aljazeera.com'
  },
  {
    id: 71,
    icon: '📺',
    name: 'CNN',
    en: 'cnn.com/video',
    desc: '美国CNN电视台官网视频频道，突发新闻、深度报道及特别节目点播。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.cnn.com/video'
  },
  {
    id: 72,
    icon: '🦅',
    name: 'PBS',
    en: 'pbs.org',
    desc: '美国公共广播公司，以高品质纪录片、教育节目和独立新闻著称。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.pbs.org/video'
  },
  // ── 音乐视频 ──
  {
    id: 73,
    icon: '🎵',
    name: 'MV热',
    en: 'mvr.cn',
    desc: '国内专业MV视频平台，华语流行、K-pop等各类音乐视频汇聚。',
    cat: '音乐视频',
    region: '国内',
    url: 'https://www.mvr.cn'
  },
  {
    id: 74,
    icon: '🎸',
    name: 'QQ音乐视频',
    en: 'y.qq.com',
    desc: '腾讯音乐旗下，正版MV、演唱会直播及音乐现场合集，海量资源。',
    cat: '音乐视频',
    region: '国内',
    url: 'https://y.qq.com/n/ryqq/mv'
  },
  {
    id: 75,
    icon: '🎤',
    name: '网易云音乐视频',
    en: 'music.163.com',
    desc: '网易云音乐视频功能，正版MV、独家现场及音乐纪录片内容丰富。',
    cat: '音乐视频',
    region: '国内',
    url: 'https://music.163.com/#/mv'
  },
  {
    id: 76,
    icon: '🎹',
    name: 'VEVO',
    en: 'vevo.com',
    desc: '全球最大正版MV平台，与主要唱片公司合作，高清官方MV应有尽有。',
    cat: '音乐视频',
    region: '海外',
    url: 'https://www.vevo.com'
  },
  {
    id: 77,
    icon: '🎧',
    name: 'Spotify Video',
    en: 'spotify.com',
    desc: 'Spotify平台的视频播客及MV功能，与音频内容深度整合。',
    cat: '音乐视频',
    region: '海外',
    url: 'https://www.spotify.com'
  },
  {
    id: 78,
    icon: '🎼',
    name: 'MTV',
    en: 'mtv.com',
    desc: '美国MTV频道官网，流行音乐视频、排行榜及明星真人秀内容。',
    cat: '音乐视频',
    region: '海外',
    url: 'https://www.mtv.com/video'
  },
  // ── 儿童 ──
  {
    id: 79,
    icon: '🧸',
    name: '优酷少儿',
    en: 'youku.com/children',
    desc: '优酷旗下儿童内容专区，国产动画、国际引进节目，安全绿色内容环境。',
    cat: '儿童',
    region: '国内',
    url: 'https://youku.com/channel/webchilden'
  },
  {
    id: 80,
    icon: '🎠',
    name: '央视少儿',
    en: 'cctvkids.com',
    desc: '中央电视台少儿频道官网，精品国产动画、益智节目及儿歌视频。',
    cat: '儿童',
    region: '国内',
    url: 'https://www.cctvkids.com'
  },
  {
    id: 81,
    icon: '🌈',
    name: 'YouTube Kids',
    en: 'youtubekids.com',
    desc: 'YouTube专为儿童设计的安全版本，内容经过筛选，支持家长监控。',
    cat: '儿童',
    region: '海外',
    url: 'https://www.youtubekids.com'
  },
  {
    id: 82,
    icon: '🦁',
    name: 'Nick Jr.',
    en: 'nickjr.com',
    desc: '美国尼克国际儿童频道旗下低幼内容平台，小猪佩奇、汪汪队等热门IP。',
    cat: '儿童',
    region: '海外',
    url: 'https://www.nickjr.com'
  },
  {
    id: 83,
    icon: '🧩',
    name: 'PBS Kids',
    en: 'pbskids.org',
    desc: '美国公共广播专为儿童打造的平台，寓教于乐的动画节目，完全免费。',
    cat: '儿童',
    region: '海外',
    url: 'https://pbskids.org/video'
  },
  {
    id: 84,
    icon: '🌟',
    name: 'Disney Junior',
    en: 'disneyjunior.com',
    desc: '迪士尼专为2-7岁幼儿设计的频道，冰雪奇缘、米老鼠等经典IP内容。',
    cat: '儿童',
    region: '海外',
    url: 'https://www.disneyplus.com/brand/disney-junior'
  },
  // ── 电影/艺术 ──
  {
    id: 85,
    icon: '🎞️',
    name: 'Mubi',
    en: 'mubi.com',
    desc: '专注艺术院线与经典电影的策展型流媒体平台，每日推送一部精选佳作。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://mubi.com'
  },
  {
    id: 86,
    icon: '🎭',
    name: 'Criterion Channel',
    en: 'criterionchannel.com',
    desc: '标准收藏公司旗下流媒体，专门收录艺术电影与大师作品，是影迷圣地。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://www.criterionchannel.com'
  },
  {
    id: 87,
    icon: '🎬',
    name: 'Tubi',
    en: 'tubitv.com',
    desc: '美国最大免费流媒体平台，广告支持，超2万部电影和剧集，无需订阅。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://tubitv.com'
  },
  {
    id: 88,
    icon: '🌸',
    name: 'Pluto TV',
    en: 'pluto.tv',
    desc: 'ViacomCBS旗下免费直播+点播平台，250+频道，完全免费无需注册。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://pluto.tv'
  },
  // ── 科技/创作 ──
  {
    id: 89,
    icon: '🛸',
    name: 'TED',
    en: 'ted.com',
    desc: '全球顶尖思想演讲平台，科技、娱乐、设计等领域大咖分享前沿见解。',
    cat: '科技/创作',
    region: '海外',
    url: 'https://www.ted.com/talks'
  },
  {
    id: 90,
    icon: '🤖',
    name: 'Nebula',
    en: 'nebula.tv',
    desc: '由头部YouTube创作者共同创办的优质内容订阅平台，独家深度内容。',
    cat: '科技/创作',
    region: '海外',
    url: 'https://nebula.tv'
  },
  {
    id: 91,
    icon: '🎨',
    name: 'ArtStation',
    en: 'artstation.com',
    desc: '顶尖数字艺术家作品展示与学习平台，含大量游戏、影视概念艺术视频教程。',
    cat: '科技/创作',
    region: '海外',
    url: 'https://www.artstation.com/learning'
  },
  {
    id: 92,
    icon: '📐',
    name: 'CG Cookie',
    en: 'cgcookie.com',
    desc: '专注Blender及3D创作的视频教程平台，从入门到进阶系统课程完整。',
    cat: '科技/创作',
    region: '海外',
    url: 'https://cgcookie.com'
  },
  {
    id: 93,
    icon: '🎥',
    name: '哔哩哔哩创作中心',
    en: 'member.bilibili.com',
    desc: 'B站UP主创作及数据分析平台，国内最具影响力的UGC创作生态之一。',
    cat: '科技/创作',
    region: '国内',
    url: 'https://member.bilibili.com'
  },
  // ── 免费电视 ──
  {
    id: 94,
    icon: '📡',
    name: 'ABC',
    en: 'abc.com',
    desc: '美国广播公司官网，热门剧集及新闻节目在线免费收看。',
    cat: '免费电视',
    region: '海外',
    url: 'https://abc.com/watch-abc-free'
  },
  {
    id: 95,
    icon: '🔵',
    name: 'NBC',
    en: 'nbc.com',
    desc: '美国全国广播公司官网，热门喜剧、剧情、真人秀节目免费收看。',
    cat: '免费电视',
    region: '海外',
    url: 'https://www.nbc.com/watch'
  },
  {
    id: 96,
    icon: '🌐',
    name: 'Crackle',
    en: 'crackle.com',
    desc: '索尼旗下免费流媒体，好莱坞电影及原创剧集，广告支持完全免费。',
    cat: '免费电视',
    region: '海外',
    url: 'https://www.crackle.com'
  },
  {
    id: 97,
    icon: '🏠',
    name: 'Kanopy',
    en: 'kanopy.com',
    desc: '通过图书馆账号免费访问的精品流媒体，大量艺术电影与纪录片资源。',
    cat: '免费电视',
    region: '海外',
    url: 'https://www.kanopy.com'
  },
  {
    id: 98,
    icon: '📺',
    name: '广东综合频道',
    en: 'gdtv.com.cn',
    desc: '广东广播电视台官方平台，粤语及普通话节目直播与点播。',
    cat: '免费电视',
    region: '国内',
    url: 'https://www.gdtv.com.cn'
  },
  // ── 旅行/美食 ──
  {
    id: 99,
    icon: '✈️',
    name: '去哪儿视频',
    en: 'travel.qunar.com',
    desc: '去哪儿旅行平台的视频内容，目的地攻略、景点实拍及旅游达人vlog。',
    cat: '旅行/美食',
    region: '国内',
    url: 'https://travel.qunar.com'
  },
  {
    id: 100,
    icon: '🍜',
    name: '下厨房视频',
    en: 'xiachufang.com',
    desc: '国内知名美食社区的视频频道，家常菜、烘焙教程及美食探店内容。',
    cat: '旅行/美食',
    region: '国内',
    url: 'https://www.xiachufang.com/video'
  },
  {
    id: 101,
    icon: '🌍',
    name: 'Travel Channel',
    en: 'travelchannel.com',
    desc: '美国旅游频道官网，全球旅行目的地视频、美食探店及探险节目。',
    cat: '旅行/美食',
    region: '海外',
    url: 'https://www.travelchannel.com/video'
  },
  {
    id: 102,
    icon: '🍳',
    name: 'Tasty',
    en: 'tasty.co',
    desc: 'BuzzFeed旗下美食视频品牌，俯拍快速食谱视频风靡全球社交媒体。',
    cat: '旅行/美食',
    region: '海外',
    url: 'https://tasty.co/videos'
  },
  {
    id: 103,
    icon: '🏝️',
    name: 'Food Network',
    en: 'foodnetwork.com',
    desc: '美国美食频道官网，明星厨师烹饪节目、餐厅探访及美食比赛直播。',
    cat: '旅行/美食',
    region: '海外',
    url: 'https://www.foodnetwork.com/videos'
  },
  // ── VR/360° ──
  {
    id: 104,
    icon: '🥽',
    name: '爱奇艺VR',
    en: 'vr.iqiyi.com',
    desc: '爱奇艺旗下VR内容平台，提供沉浸式360°视频及VR电影体验。',
    cat: 'VR/360°',
    region: '国内',
    url: 'https://vr.iqiyi.com'
  },
  {
    id: 105,
    icon: '🌐',
    name: 'YouTube VR',
    en: 'youtube.com/vr',
    desc: 'YouTube 360°及VR内容专区，支持Google Cardboard、Daydream设备播放。',
    cat: 'VR/360°',
    region: '海外',
    url: 'https://www.youtube.com/channel/UCzWQYUVCpZqtN93H8RR44Qw'
  },
  {
    id: 106,
    icon: '🎭',
    name: 'Oculus TV',
    en: 'meta.com/experiences',
    desc: 'Meta Quest平台VR影院，支持各类主流流媒体App的VR沉浸式观看。',
    cat: 'VR/360°',
    region: '海外',
    url: 'https://www.meta.com/experiences/oculus-tv'
  },
  // ── 垂直/特色 ──
  {
    id: 107,
    icon: '🐕',
    name: '宠物视频(抖音)',
    en: 'douyin.com',
    desc: '抖音宠物视频合集，猫猫狗狗萌宠内容，治愈系短视频代表。',
    cat: '垂直/特色',
    region: '国内',
    url: 'https://www.douyin.com/search/宠物'
  },
  {
    id: 108,
    icon: '💪',
    name: 'Keep视频',
    en: 'keep.com',
    desc: '国内知名运动健身App的教学视频库，瑜伽、跑步、力量训练应有尽有。',
    cat: '垂直/特色',
    region: '国内',
    url: 'https://www.keep.com/video'
  },
  {
    id: 109,
    icon: '🐾',
    name: 'The Dodo',
    en: 'thedodo.com',
    desc: '全球最大动物与宠物视频媒体，感人治愈向内容，Facebook播放量惊人。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.thedodo.com'
  },
  {
    id: 110,
    icon: '😂',
    name: 'FailArmy',
    en: 'failarmy.com',
    desc: '专注搞笑失误和意外视频的频道，UGC搞笑内容合辑，轻松娱乐首选。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.failarmy.com'
  },
  // ── 新增100个 ──
  // 综合视频（国内）
  {
    id: 111,
    icon: '🎦',
    name: '哔哩哔哩番剧',
    en: 'bilibili.com/anime',
    desc: 'B站番剧区，正版日漫、国产动画及独家引进内容，弹幕氛围浓厚。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.bilibili.com/anime'
  },
  {
    id: 112,
    icon: '🌺',
    name: '咪咕视频',
    en: 'migu.cn',
    desc: '中国移动旗下视频平台，体育赛事版权丰富，5G超高清直播领先。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.migu.cn'
  },
  {
    id: 113,
    icon: '🎯',
    name: '西瓜视频',
    en: 'ixigua.com',
    desc: '字节跳动旗下中长视频平台，知识、纪录片、影视内容丰富，创作者生态活跃。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.ixigua.com'
  },
  {
    id: 114,
    icon: '🔶',
    name: '好看视频',
    en: 'haokan.baidu.com',
    desc: '百度旗下视频平台，依托百度搜索流量，涵盖资讯、娱乐、知识等内容。',
    cat: '综合视频',
    region: '国内',
    url: 'https://haokan.baidu.com'
  },
  {
    id: 115,
    icon: '🎋',
    name: '竹子视频',
    en: 'zhuzivideo.com',
    desc: '专注高品质原创内容的视频平台，纪录片及人文类内容见长。',
    cat: '综合视频',
    region: '国内',
    url: 'https://www.zhuzivideo.com'
  },
  // 综合视频（海外）
  {
    id: 116,
    icon: '🇰🇷',
    name: 'Naver TV',
    en: 'tv.naver.com',
    desc: '韩国最大门户Naver旗下视频平台，韩剧、综艺、K-pop内容丰富。',
    cat: '综合视频',
    region: '海外',
    url: 'https://tv.naver.com'
  },
  {
    id: 117,
    icon: '🇯🇵',
    name: 'AbemaTV',
    en: 'abema.tv',
    desc: '日本网络电视平台，提供新闻、动漫、体育等多频道免费直播与点播。',
    cat: '综合视频',
    region: '海外',
    url: 'https://abema.tv'
  },
  {
    id: 118,
    icon: '🇮🇳',
    name: 'Hotstar',
    en: 'hotstar.com',
    desc: '印度最大流媒体平台，板球赛事、宝莱坞电影及迪士尼内容，用户超5亿。',
    cat: '综合视频',
    region: '海外',
    url: 'https://www.hotstar.com'
  },
  {
    id: 119,
    icon: '🇧🇷',
    name: 'Globoplay',
    en: 'globoplay.globo.com',
    desc: '巴西最大媒体集团Globo旗下流媒体，葡语内容最全，覆盖拉美市场。',
    cat: '综合视频',
    region: '海外',
    url: 'https://globoplay.globo.com'
  },
  {
    id: 120,
    icon: '🇷🇺',
    name: 'Rutube',
    en: 'rutube.ru',
    desc: '俄罗斯本土视频平台，国内新闻、娱乐及教育内容，近年用户快速增长。',
    cat: '综合视频',
    region: '海外',
    url: 'https://rutube.ru'
  },
  // 短视频（新增）
  {
    id: 121,
    icon: '🎬',
    name: '视频号',
    en: 'channels.weixin.qq.com',
    desc: '微信旗下短视频平台，依托微信12亿用户，社交裂变传播能力极强。',
    cat: '短视频',
    region: '国内',
    url: 'https://channels.weixin.qq.com'
  },
  {
    id: 122,
    icon: '🌿',
    name: '小红书视频',
    en: 'xiaohongshu.com',
    desc: '小红书平台的视频内容，生活方式、美妆、旅行vlog，女性用户为主。',
    cat: '短视频',
    region: '国内',
    url: 'https://www.xiaohongshu.com'
  },
  {
    id: 123,
    icon: '🎠',
    name: '皮皮虾',
    en: 'pipix.com',
    desc: '字节跳动旗下搞笑内容社区，沙雕视频、表情包及趣味内容聚集地。',
    cat: '短视频',
    region: '国内',
    url: 'https://www.pipix.com'
  },
  {
    id: 124,
    icon: '🐦',
    name: 'X (Twitter) Video',
    en: 'x.com',
    desc: 'X平台的视频内容，新闻事件第一现场，创作者短视频及直播功能。',
    cat: '短视频',
    region: '海外',
    url: 'https://x.com'
  },
  {
    id: 125,
    icon: '📌',
    name: 'Pinterest Video',
    en: 'pinterest.com',
    desc: 'Pinterest平台的视频Pin功能，创意灵感、DIY教程及生活方式短视频。',
    cat: '短视频',
    region: '海外',
    url: 'https://www.pinterest.com'
  },
  {
    id: 126,
    icon: '🎵',
    name: 'Byte',
    en: 'byte.co',
    desc: '6秒循环短视频平台，Vine创始人打造，创意内容社区，艺术氛围浓厚。',
    cat: '短视频',
    region: '海外',
    url: 'https://byte.co'
  },
  // 流媒体/OTT（新增）
  {
    id: 127,
    icon: '🇰🇷',
    name: 'Wavve',
    en: 'wavve.com',
    desc: '韩国三大广播公司联合打造的流媒体，韩剧、综艺、新闻内容最全。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.wavve.com'
  },
  {
    id: 128,
    icon: '🇰🇷',
    name: 'Watcha',
    en: 'watcha.com',
    desc: '韩国订阅制流媒体，以个性化推荐算法著称，韩剧及海外内容丰富。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://watcha.com'
  },
  {
    id: 129,
    icon: '🇯🇵',
    name: 'U-NEXT',
    en: 'unext.jp',
    desc: '日本最大订阅制视频平台，动漫、电影、电视剧及成人内容，内容量第一。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://video.unext.jp'
  },
  {
    id: 130,
    icon: '🇯🇵',
    name: 'dTV',
    en: 'video.dmkt-sp.jp',
    desc: 'NTT Docomo旗下流媒体，日本电视剧、动漫及音乐视频，月费低廉。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://video.dmkt-sp.jp'
  },
  {
    id: 131,
    icon: '🇬🇧',
    name: 'ITVX',
    en: 'itv.com',
    desc: '英国ITV电视台流媒体平台，英剧、真人秀及新闻节目，部分内容免费。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.itv.com'
  },
  {
    id: 132,
    icon: '🇦🇺',
    name: 'Stan',
    en: 'stan.com.au',
    desc: '澳大利亚本土流媒体，好莱坞大片、澳剧及体育内容，本地化运营出色。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.stan.com.au'
  },
  {
    id: 133,
    icon: '🇨🇦',
    name: 'Crave',
    en: 'crave.ca',
    desc: '加拿大Bell Media旗下流媒体，HBO内容、Showtime剧集及加拿大本土节目。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.crave.ca'
  },
  {
    id: 134,
    icon: '🌍',
    name: 'Shahid',
    en: 'shahid.net',
    desc: '中东最大阿拉伯语流媒体平台，MBC集团旗下，覆盖22个阿拉伯国家。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://shahid.net'
  },
  {
    id: 135,
    icon: '🇮🇳',
    name: 'ZEE5',
    en: 'zee5.com',
    desc: '印度ZEE娱乐旗下流媒体，支持12种印度语言，宝莱坞及地区内容丰富。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.zee5.com'
  },
  {
    id: 136,
    icon: '🇮🇳',
    name: 'SonyLIV',
    en: 'sonyliv.com',
    desc: '索尼印度旗下流媒体，板球、摔跤等体育赛事及索尼电视剧内容。',
    cat: '流媒体/OTT',
    region: '海外',
    url: 'https://www.sonyliv.com'
  },
  // 动漫（新增）
  {
    id: 137,
    icon: '🌙',
    name: '爱奇艺动漫',
    en: 'iqiyi.com/anime',
    desc: '爱奇艺动漫专区，正版日漫、国产动画及独家引进内容，资源丰富。',
    cat: '动漫',
    region: '国内',
    url: 'https://www.iqiyi.com/anime'
  },
  {
    id: 138,
    icon: '🎌',
    name: '腾讯动漫',
    en: 'ac.qq.com',
    desc: '腾讯旗下动漫平台，国漫、日漫正版资源，与腾讯视频深度整合。',
    cat: '动漫',
    region: '国内',
    url: 'https://ac.qq.com'
  },
  {
    id: 139,
    icon: '🌸',
    name: '优酷动漫',
    en: 'youku.com/anime',
    desc: '优酷动漫专区，正版日漫及国产动画，阿里大文娱生态内容支撑。',
    cat: '动漫',
    region: '国内',
    url: 'https://www.youku.com/category/show/type_anime'
  },
  {
    id: 140,
    icon: '🎏',
    name: 'Anime-Planet',
    en: 'anime-planet.com',
    desc: '全球动漫数据库与推荐平台，收录4万+动漫，支持合法在线观看链接。',
    cat: '动漫',
    region: '海外',
    url: 'https://www.anime-planet.com'
  },
  {
    id: 141,
    icon: '🗡️',
    name: 'RetroCrush',
    en: 'retrocrush.tv',
    desc: '专注经典老番的免费动漫流媒体，80-90年代日本动画宝库，广告支持。',
    cat: '动漫',
    region: '海外',
    url: 'https://www.retrocrush.tv'
  },
  {
    id: 142,
    icon: '🎐',
    name: 'Tubi Anime',
    en: 'tubitv.com/category/anime',
    desc: 'Tubi平台动漫专区，大量免费正版动漫，无需订阅广告支持观看。',
    cat: '动漫',
    region: '海外',
    url: 'https://tubitv.com/category/anime'
  },
  // 教育/学习（新增）
  {
    id: 143,
    icon: '🏛️',
    name: '超星学习通',
    en: 'chaoxing.com',
    desc: '国内高校广泛使用的在线学习平台，课程视频、直播课及学习管理一体化。',
    cat: '教育/学习',
    region: '国内',
    url: 'https://www.chaoxing.com'
  },
  {
    id: 144,
    icon: '📝',
    name: '腾讯课堂',
    en: 'ke.qq.com',
    desc: '腾讯旗下职业技能学习平台，IT、设计、职场等课程，直播+录播双模式。',
    cat: '教育/学习',
    region: '国内',
    url: 'https://ke.qq.com'
  },
  {
    id: 145,
    icon: '🎯',
    name: '网易云课堂',
    en: 'study.163.com',
    desc: '网易旗下职业技能学习平台，IT编程、设计、运营等实用课程丰富。',
    cat: '教育/学习',
    region: '国内',
    url: 'https://study.163.com'
  },
  {
    id: 146,
    icon: '🔬',
    name: '慕课网',
    en: 'imooc.com',
    desc: '国内专注IT技术的在线学习平台，编程、大数据、AI等课程质量高。',
    cat: '教育/学习',
    region: '国内',
    url: 'https://www.imooc.com'
  },
  {
    id: 147,
    icon: '🌱',
    name: 'Pluralsight',
    en: 'pluralsight.com',
    desc: '面向技术人员的在线学习平台，软件开发、IT运维、数据科学课程专业。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.pluralsight.com'
  },
  {
    id: 148,
    icon: '💎',
    name: 'MasterClass',
    en: 'masterclass.com',
    desc: '顶级大师授课平台，斯皮尔伯格教电影、科比教篮球，品质极高。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.masterclass.com'
  },
  {
    id: 149,
    icon: '🧠',
    name: 'Brilliant',
    en: 'brilliant.org',
    desc: '互动式STEM学习平台，数学、科学、编程通过解题视频深度学习。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://brilliant.org'
  },
  {
    id: 150,
    icon: '🌐',
    name: 'FutureLearn',
    en: 'futurelearn.com',
    desc: '英国开放大学旗下MOOC平台，全球顶尖大学课程，社交学习模式独特。',
    cat: '教育/学习',
    region: '海外',
    url: 'https://www.futurelearn.com'
  },
  // 直播（新增）
  {
    id: 151,
    icon: '🌊',
    name: '花椒直播',
    en: 'huajiao.com',
    desc: '国内综合直播平台，才艺秀场、游戏、户外多元内容，互动功能丰富。',
    cat: '直播',
    region: '国内',
    url: 'https://www.huajiao.com'
  },
  {
    id: 152,
    icon: '🎪',
    name: 'NOW直播',
    en: 'now.qq.com',
    desc: '腾讯旗下综合直播平台，明星互动、游戏、才艺直播，与QQ深度整合。',
    cat: '直播',
    region: '国内',
    url: 'https://now.qq.com'
  },
  {
    id: 153,
    icon: '🌙',
    name: '陌陌直播',
    en: 'immomo.com',
    desc: '陌陌旗下直播平台，社交属性强，才艺秀场及互动直播内容丰富。',
    cat: '直播',
    region: '国内',
    url: 'https://www.immomo.com'
  },
  {
    id: 154,
    icon: '🎭',
    name: 'AfreecaTV',
    en: 'afreecatv.com',
    desc: '韩国最大直播平台，游戏、体育、娱乐内容，BJ（主播）文化发源地。',
    cat: '直播',
    region: '海外',
    url: 'https://www.afreecatv.com'
  },
  {
    id: 155,
    icon: '🎮',
    name: 'Nimo TV',
    en: 'nimo.tv',
    desc: '腾讯投资的东南亚游戏直播平台，覆盖印尼、泰国、巴西等新兴市场。',
    cat: '直播',
    region: '海外',
    url: 'https://www.nimo.tv'
  },
  {
    id: 156,
    icon: '🔴',
    name: 'Bigo Live',
    en: 'bigo.tv',
    desc: '新加坡直播平台，覆盖150+国家，才艺、游戏、社交直播，全球化运营。',
    cat: '直播',
    region: '海外',
    url: 'https://www.bigo.tv'
  },
  // 体育（新增）
  {
    id: 157,
    icon: '⚽',
    name: '新浪体育',
    en: 'sports.sina.com.cn',
    desc: '新浪旗下体育视频平台，足球、篮球、网球等赛事视频及集锦。',
    cat: '体育',
    region: '国内',
    url: 'https://sports.sina.com.cn/video'
  },
  {
    id: 158,
    icon: '🏊',
    name: '咪咕体育',
    en: 'migu.cn/sports',
    desc: '中国移动旗下体育平台，世界杯、欧冠、CBA等顶级赛事独家直播。',
    cat: '体育',
    region: '国内',
    url: 'https://www.migu.cn/sports'
  },
  {
    id: 159,
    icon: '🏈',
    name: 'NFL+',
    en: 'nfl.com',
    desc: '美国橄榄球联盟官方流媒体，NFL全场比赛直播及点播，球迷必备。',
    cat: '体育',
    region: '海外',
    url: 'https://www.nfl.com/plus'
  },
  {
    id: 160,
    icon: '🏀',
    name: 'NBA League Pass',
    en: 'nba.com',
    desc: 'NBA官方直播订阅服务，全赛季所有比赛直播及回放，多语言解说。',
    cat: '体育',
    region: '海外',
    url: 'https://www.nba.com/league-pass'
  },
  {
    id: 161,
    icon: '⚽',
    name: 'UEFA.tv',
    en: 'uefa.tv',
    desc: '欧足联官方视频平台，欧冠、欧联杯精彩集锦及历史经典比赛免费观看。',
    cat: '体育',
    region: '海外',
    url: 'https://www.uefa.tv'
  },
  {
    id: 162,
    icon: '🎾',
    name: 'Tennis TV',
    en: 'tennistv.com',
    desc: 'ATP官方网球直播平台，全年巡回赛直播及点播，网球迷首选。',
    cat: '体育',
    region: '海外',
    url: 'https://www.tennistv.com'
  },
  // 新闻/纪录片（新增）
  {
    id: 163,
    icon: '📺',
    name: '澎湃新闻视频',
    en: 'thepaper.cn',
    desc: '澎湃新闻旗下视频频道，深度调查报道及新闻纪录片，原创内容质量高。',
    cat: '新闻/纪录片',
    region: '国内',
    url: 'https://www.thepaper.cn/video'
  },
  {
    id: 164,
    icon: '🎙️',
    name: '观察者网视频',
    en: 'guancha.cn',
    desc: '观察者网旗下视频频道，国际时事评论及深度纪录片，视角独特。',
    cat: '新闻/纪录片',
    region: '国内',
    url: 'https://www.guancha.cn/video'
  },
  {
    id: 165,
    icon: '🌍',
    name: 'DW Documentary',
    en: 'dw.com',
    desc: '德国之声纪录片频道，全球政治、文化、科技深度纪录片，多语言版本。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.dw.com/en/documentary'
  },
  {
    id: 166,
    icon: '🇫🇷',
    name: 'Arte',
    en: 'arte.tv',
    desc: '法德联合文化电视台，欧洲顶级艺术纪录片、文化节目，免费在线观看。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.arte.tv'
  },
  {
    id: 167,
    icon: '🌐',
    name: 'Vice',
    en: 'vice.com/video',
    desc: '美国Vice媒体视频频道，深度调查报道、反叛文化纪录片，风格独特。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.vice.com/en/video'
  },
  {
    id: 168,
    icon: '🦊',
    name: 'Fox News Video',
    en: 'foxnews.com/video',
    desc: '美国福克斯新闻官网视频，保守派立场，美国政治及时事评论内容。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://www.foxnews.com/video'
  },
  {
    id: 169,
    icon: '🌿',
    name: 'CuriosityStream',
    en: 'curiositystream.com',
    desc: '专注科学、历史、自然纪录片的订阅平台，Discovery创始人打造。',
    cat: '新闻/纪录片',
    region: '海外',
    url: 'https://curiositystream.com'
  },
  // 音乐视频（新增）
  {
    id: 170,
    icon: '🎵',
    name: '酷狗音乐视频',
    en: 'kugou.com',
    desc: '酷狗音乐旗下MV及演唱会视频，华语流行、粤语歌曲资源丰富。',
    cat: '音乐视频',
    region: '国内',
    url: 'https://www.kugou.com/mv'
  },
  {
    id: 171,
    icon: '🎶',
    name: '酷我音乐视频',
    en: 'kuwo.cn',
    desc: '酷我音乐旗下视频内容，正版MV及音乐现场，与酷狗同属腾讯音乐。',
    cat: '音乐视频',
    region: '国内',
    url: 'https://www.kuwo.cn/mv'
  },
  {
    id: 172,
    icon: '🎸',
    name: 'Apple Music Video',
    en: 'music.apple.com',
    desc: 'Apple Music平台的MV及音乐纪录片，独家内容与高品质音频深度整合。',
    cat: '音乐视频',
    region: '海外',
    url: 'https://music.apple.com'
  },
  {
    id: 173,
    icon: '🎤',
    name: 'Tidal Video',
    en: 'tidal.com',
    desc: 'Jay-Z创办的高品质音乐流媒体，独家MV、演唱会直播及音乐纪录片。',
    cat: '音乐视频',
    region: '海外',
    url: 'https://tidal.com/videos'
  },
  {
    id: 174,
    icon: '🎹',
    name: 'Pitchfork.tv',
    en: 'pitchfork.com/tv',
    desc: '权威音乐媒体Pitchfork的视频频道，独家现场演出、艺人专访及MV。',
    cat: '音乐视频',
    region: '海外',
    url: 'https://pitchfork.com/tv'
  },
  // 儿童（新增）
  {
    id: 175,
    icon: '🐼',
    name: '爱奇艺少儿',
    en: 'iqiyi.com/kids',
    desc: '爱奇艺旗下儿童内容平台，国产动画、引进节目，家长管控功能完善。',
    cat: '儿童',
    region: '国内',
    url: 'https://www.iqiyi.com/kids'
  },
  {
    id: 176,
    icon: '🦊',
    name: '腾讯视频少儿',
    en: 'v.qq.com/kids',
    desc: '腾讯视频儿童专区，正版动画、益智节目，与QQ浏览器儿童模式联动。',
    cat: '儿童',
    region: '国内',
    url: 'https://v.qq.com/kids'
  },
  {
    id: 177,
    icon: '🌈',
    name: 'Cartoon Network',
    en: 'cartoonnetwork.com',
    desc: '美国卡通网络官网，探险时光、飞天小女警等经典动画，免费在线观看。',
    cat: '儿童',
    region: '海外',
    url: 'https://www.cartoonnetwork.com/video'
  },
  {
    id: 178,
    icon: '🧸',
    name: 'CBeebies',
    en: 'bbc.co.uk/cbeebies',
    desc: 'BBC旗下幼儿频道，英国高品质儿童节目，寓教于乐，家长口碑极佳。',
    cat: '儿童',
    region: '海外',
    url: 'https://www.bbc.co.uk/cbeebies'
  },
  {
    id: 179,
    icon: '🎠',
    name: 'Kidoodle.TV',
    en: 'kidoodle.tv',
    desc: '加拿大儿童安全流媒体，家长可完全管控内容，广告支持免费观看。',
    cat: '儿童',
    region: '海外',
    url: 'https://kidoodle.tv'
  },
  // 电影/艺术（新增）
  {
    id: 180,
    icon: '🎬',
    name: '时光网视频',
    en: 'mtime.com',
    desc: '国内知名电影社区的视频频道，预告片、幕后花絮及影评人视频内容。',
    cat: '电影/艺术',
    region: '国内',
    url: 'https://www.mtime.com/video'
  },
  {
    id: 181,
    icon: '🎞️',
    name: 'Plex',
    en: 'plex.tv',
    desc: '媒体服务器+免费流媒体平台，数千部免费电影和剧集，广告支持。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://www.plex.tv/watch-free'
  },
  {
    id: 182,
    icon: '🌟',
    name: 'Shudder',
    en: 'shudder.com',
    desc: 'AMC旗下恐怖片专属流媒体，独家恐怖、惊悚、超自然题材内容。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://www.shudder.com'
  },
  {
    id: 183,
    icon: '🎭',
    name: 'BritBox',
    en: 'britbox.com',
    desc: 'BBC与ITV联合打造的英剧流媒体，英国经典剧集及新剧，英剧迷必备。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://www.britbox.com'
  },
  {
    id: 184,
    icon: '🌺',
    name: 'Acorn TV',
    en: 'acorn.tv',
    desc: '专注英国及英联邦国家影视内容的流媒体，英剧、澳剧、爱尔兰剧集。',
    cat: '电影/艺术',
    region: '海外',
    url: 'https://acorn.tv'
  },
  // 科技/创作（新增）
  {
    id: 185,
    icon: '🔧',
    name: 'freeCodeCamp',
    en: 'freecodecamp.org',
    desc: '免费编程学习平台，YouTube频道拥有数百小时完整编程课程，完全免费。',
    cat: '科技/创作',
    region: '海外',
    url: 'https://www.freecodecamp.org/news/watch-videos'
  },
  {
    id: 186,
    icon: '🖥️',
    name: 'Fireship',
    en: 'fireship.io',
    desc: '以100秒系列视频著称的编程教育频道，快速讲解技术概念，开发者必看。',
    cat: '科技/创作',
    region: '海外',
    url: 'https://fireship.io'
  },
  {
    id: 187,
    icon: '🎨',
    name: 'Domestika',
    en: 'domestika.org',
    desc: '西班牙创意课程平台，设计、插画、摄影、手工艺等课程，拉美用户众多。',
    cat: '科技/创作',
    region: '海外',
    url: 'https://www.domestika.org'
  },
  {
    id: 188,
    icon: '📹',
    name: '站酷视频',
    en: 'zcool.com.cn',
    desc: '国内设计师社区站酷旗下视频，设计教程、创意分享及行业资讯内容。',
    cat: '科技/创作',
    region: '国内',
    url: 'https://www.zcool.com.cn/video'
  },
  {
    id: 189,
    icon: '🎬',
    name: '虎课网',
    en: 'huke88.com',
    desc: '国内设计学习平台，PS、AI、C4D等设计软件教程，实战案例丰富。',
    cat: '科技/创作',
    region: '国内',
    url: 'https://huke88.com'
  },
  // 免费电视（新增）
  {
    id: 190,
    icon: '🇩🇪',
    name: 'ZDF Mediathek',
    en: 'zdf.de',
    desc: '德国第二电视台媒体库，德语新闻、纪录片及娱乐节目，免费在线观看。',
    cat: '免费电视',
    region: '海外',
    url: 'https://www.zdf.de/serien'
  },
  {
    id: 191,
    icon: '🇫🇷',
    name: 'France.tv',
    en: 'france.tv',
    desc: '法国公共电视台流媒体，法语新闻、文化节目及纪录片，免费观看。',
    cat: '免费电视',
    region: '海外',
    url: 'https://www.france.tv'
  },
  {
    id: 192,
    icon: '🇦🇺',
    name: 'ABC iview',
    en: 'iview.abc.net.au',
    desc: '澳大利亚广播公司免费流媒体，澳洲新闻、纪录片及本土剧集。',
    cat: '免费电视',
    region: '海外',
    url: 'https://iview.abc.net.au'
  },
  {
    id: 193,
    icon: '🇳🇿',
    name: 'TVNZ+',
    en: 'tvnz.co.nz',
    desc: '新西兰国家电视台免费流媒体，本土新闻、剧集及国际引进内容。',
    cat: '免费电视',
    region: '海外',
    url: 'https://www.tvnz.co.nz/shows'
  },
  {
    id: 194,
    icon: '📺',
    name: '湖南卫视官网',
    en: 'hunantv.com',
    desc: '湖南广播电视台官方平台，热门综艺、电视剧直播与点播，芒果TV前身。',
    cat: '免费电视',
    region: '国内',
    url: 'https://www.hunantv.com'
  },
  // 旅行/美食（新增）
  {
    id: 195,
    icon: '🍱',
    name: '美食台',
    en: 'meishitai.com',
    desc: '国内专注美食内容的视频平台，家常菜、烘焙、餐厅探店视频丰富。',
    cat: '旅行/美食',
    region: '国内',
    url: 'https://www.meishitai.com'
  },
  {
    id: 196,
    icon: '🌏',
    name: '穷游网视频',
    en: 'qyer.com',
    desc: '穷游旅行社区的视频内容，背包客旅行攻略、目的地实拍及旅行vlog。',
    cat: '旅行/美食',
    region: '国内',
    url: 'https://www.qyer.com/video'
  },
  {
    id: 197,
    icon: '🍕',
    name: 'Bon Appétit',
    en: 'bonappetit.com/video',
    desc: '美国顶级美食媒体视频频道，专业厨师教学、食材探索及餐厅文化。',
    cat: '旅行/美食',
    region: '海外',
    url: 'https://www.bonappetit.com/video'
  },
  {
    id: 198,
    icon: '✈️',
    name: 'Condé Nast Traveler',
    en: 'cntraveler.com',
    desc: '顶级旅行媒体视频频道，全球最美目的地、奢华酒店及旅行生活方式。',
    cat: '旅行/美食',
    region: '海外',
    url: 'https://www.cntraveler.com/video'
  },
  // VR/360°（新增）
  {
    id: 199,
    icon: '🥽',
    name: 'Within VR',
    en: 'with.in',
    desc: '专注VR叙事内容的平台，获奖VR短片及沉浸式体验，支持多种VR设备。',
    cat: 'VR/360°',
    region: '海外',
    url: 'https://with.in'
  },
  {
    id: 200,
    icon: '🌐',
    name: 'Littlstar',
    en: 'littlstar.com',
    desc: 'VR及360°视频平台，支持PlayStation VR、Oculus等主流设备，内容多元。',
    cat: 'VR/360°',
    region: '海外',
    url: 'https://littlstar.com'
  },
  // 垂直/特色（新增）
  {
    id: 201,
    icon: '🏋️',
    name: 'Peloton',
    en: 'onepeloton.com',
    desc: '美国健身流媒体平台，直播+点播健身课程，骑行、跑步、瑜伽全覆盖。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.onepeloton.com'
  },
  {
    id: 202,
    icon: '🧘',
    name: 'Gaia',
    en: 'gaia.com',
    desc: '专注意识扩展内容的流媒体，瑜伽、冥想、灵性探索及另类纪录片。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.gaia.com'
  },
  {
    id: 203,
    icon: '🎮',
    name: 'IGN Video',
    en: 'ign.com/videos',
    desc: '全球最大游戏媒体IGN的视频频道，游戏评测、预告片及电竞赛事内容。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.ign.com/videos'
  },
  {
    id: 204,
    icon: '🎮',
    name: '游民星空视频',
    en: 'gamersky.com',
    desc: '国内知名游戏媒体的视频频道，游戏评测、攻略及电竞赛事内容丰富。',
    cat: '垂直/特色',
    region: '国内',
    url: 'https://www.gamersky.com/video'
  },
  {
    id: 205,
    icon: '🚗',
    name: 'Motor Trend',
    en: 'motortrend.com',
    desc: '美国顶级汽车媒体流媒体，汽车评测、赛车比赛及汽车文化纪录片。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.motortrend.com/plus'
  },
  {
    id: 206,
    icon: '🚗',
    name: '汽车之家视频',
    en: 'autohome.com.cn',
    desc: '国内最大汽车媒体的视频频道，新车评测、试驾体验及汽车资讯内容。',
    cat: '垂直/特色',
    region: '国内',
    url: 'https://www.autohome.com.cn/video'
  },
  {
    id: 207,
    icon: '🏠',
    name: 'HGTV',
    en: 'hgtv.com',
    desc: '美国家居改造频道，房屋翻新、室内设计及房产节目，家居爱好者必看。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.hgtv.com/video'
  },
  {
    id: 208,
    icon: '🌿',
    name: '绿色和平视频',
    en: 'greenpeace.org',
    desc: '国际环保组织绿色和平的视频内容，环境纪录片及气候变化议题深度报道。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.greenpeace.org/international/video'
  },
  {
    id: 209,
    icon: '🔭',
    name: 'NASA Video',
    en: 'nasa.gov/multimedia/videogallery',
    desc: 'NASA官方视频库，太空探索、火箭发射及宇宙科普内容，完全免费。',
    cat: '垂直/特色',
    region: '海外',
    url: 'https://www.nasa.gov/multimedia/videogallery'
  },
  {
    id: 210,
    icon: '🎭',
    name: '一条视频',
    en: 'yicai.com',
    desc: '国内高品质生活方式视频媒体，美食、设计、艺术及人物故事，调性精致。',
    cat: '垂直/特色',
    region: '国内',
    url: 'https://www.yicai.com/video'
  }
]

export default [
  {
    url: '/api/videos',
    method: 'get',
    response: ({ query }: any) => {
      const page = parseInt(query.page) || 1
      const pageSize = parseInt(query.pageSize) || 30
      const category = query.category || '全部'
      const keyword = query.keyword || ''

      let filteredData = videosData

      if (category && category !== '全部') {
        filteredData = filteredData.filter((item) => item.cat === category)
      }

      if (keyword) {
        const lowerKeyword = keyword.toLowerCase()
        filteredData = filteredData.filter(
          (item) =>
            item.name.toLowerCase().includes(lowerKeyword) ||
            item.desc.toLowerCase().includes(lowerKeyword) ||
            item.en.toLowerCase().includes(lowerKeyword) ||
            item.cat.includes(lowerKeyword) ||
            item.region.includes(lowerKeyword)
        )
      }

      const total = filteredData.length
      const start = (page - 1) * pageSize
      const list = filteredData.slice(start, start + pageSize)

      return {
        code: 200,
        message: 'success',
        data: { list, total, page, pageSize, totalPages: Math.ceil(total / pageSize) }
      }
    }
  },
  {
    url: '/api/video-categories',
    method: 'get',
    response: () => {
      return {
        code: 200,
        message: 'success',
        data: [
          '全部',
          '综合视频',
          '短视频',
          '流媒体/OTT',
          '动漫',
          '教育/学习',
          '直播',
          '体育',
          '新闻/纪录片',
          '音乐视频',
          '儿童',
          '电影/艺术',
          '科技/创作',
          '免费电视',
          '旅行/美食',
          'VR/360°',
          '垂直/特色'
        ]
      }
    }
  }
] as MockMethod[]
