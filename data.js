// 11 座雪场巡礼 · 数据来源：雪场官网/百科/官方统计页（2026-11 考古）
// year/alt 置信不足处留空不硬编
var RESORTS=[
 // ── 阿尔卑斯 · Alps ──
 {en:"Val d'Isère",cn:'瓦勒迪泽尔',loc:'法国 · 萨瓦',alt:'1,850m',season:'11月末–5月初',grp:'alps',lat:45.447,lng:7.017,tags:['Espace Killy','冬奥'],
  d:'1992 年冬奥会赛场，与 Tignes 连成 Espace Killy 300km 雪域——阿尔卑斯最经典的绅士雪场，村子本身就是风景。'},
 {en:'Tignes',cn:'蒂涅',loc:'法国 · 萨瓦',alt:'2,100m',season:'全年（冰川）',grp:'alps',lat:45.467,lng:6.905,tags:['Grande Motte 冰川','夏滑'],
  d:'Grande Motte 冰川把雪季拉到全年——夏天在 3,000m 冰川上滑回 2,100m 的湖边村庄。'},
 {en:'Zermatt',cn:'采尔马特',loc:'瑞士 · 瓦莱',alt:'1,620m',season:'全年（冰川）',grp:'alps',lat:46.021,lng:7.749,tags:['马特洪峰','3883m'],
  d:'马特洪峰脚下的无车山村，Matterhorn Glacier Paradise 缆车站 3,883m 是欧洲最高——滑进瑞士，抬头就是那座山。'},
 {en:'Dolomiti',cn:'多洛米蒂',loc:'意大利 · 南蒂罗尔',alt:'',season:'12月–4月',grp:'alps',lat:46.47,lng:11.77,tags:['1200km 连滑','Sellaronda'],
  d:'Dolomiti Superski 十二山谷 1,200km 一张雪票——Sellaronda 环线绕着淡粉色山峰滑一整天，中途吃顿意面。'},
 {en:'Sölden',cn:'索尔登',loc:'奥地利 · Ötztal',alt:'1,378m',season:'9月中–5月初',grp:'alps',lat:46.976,lng:11.007,tags:['双冰川','007 ELEMENTS'],
  d:'Rettenbach 与 Tiefenbach 双冰川，BIG 3 三座 3,000m 观景台——007《幽灵党》在这里拍，山顶现在还有一座 007 ELEMENTS 馆。'},
 // ── 拉普兰 · Lapland ──
 {en:'Levi',cn:'莱维',loc:'芬兰 · 基蒂莱',alt:'531m',season:'10月–5月',grp:'lapland',lat:67.804,lng:24.809,tags:['拉普兰最大','极光'],
  d:'拉普兰最大的雪场，北极圈内——滑到傍晚，运气好抬头就是极光，世界杯滑雪站也在这里。'},
 {en:'Ruka',cn:'卢卡',loc:'芬兰 · 库萨莫',alt:'492m',season:'10月–5月',grp:'lapland',lat:66.169,lng:29.475,tags:['41 道雪道','夜滑'],
  d:'41 条雪道 22 条索道，一年滑 200 天以上——芬兰人的「可靠得像太阳」的雪场，夜滑亮得像圣诞。'},
 {en:'Saariselkä',cn:'萨里塞尔卡',loc:'芬兰 · 伊纳里',alt:'',season:'10月底–5月',grp:'lapland',lat:68.415,lng:27.396,tags:['最北','驯鹿'],
  d:'芬兰最北端的雪场之一，荒原冻土上的滑雪村——越过树线就是无边的白色，驯鹿会出现在雪道边上。'},
 // ── 亚洲粉雪 · Asia ──
 {en:'Jikepulin',cn:'吉克普林',loc:'中国 · 新疆禾木',alt:'2,848m',season:'10月–5月',grp:'asia',lat:48.42,lng:87.03,tags:['落差1466m 中国第一','阿尔泰粉雪','103条雪道'],
  d:'中国垂直落差最大（1,466m）、可可托海道 11.2km 亚洲最长——「中国粉雪制造商」，年均积雪 2m+，禾木村的图瓦木屋就在山下。道外要带雪崩三件套结伴滑。'},
 {en:'Gulmarg',cn:'古尔默吉',loc:'印度 · 克什米尔',alt:'2,650m',season:'12月–4月',grp:'asia',lat:34.048,lng:74.380,tags:['3980m 世界最高滑缆车','野雪'],
  d:'喜马拉雅里的野雪圣地：Gondola 二期直上 Apharwat 3,980m——世界最高可滑缆车，年降雪 14 米，18 个雪碗等人来开。'},
 {en:'Teine',cn:'札幌手稻',loc:'日本 · 北海道',alt:'1,060m',season:'11月末–4月',grp:'asia',lat:43.056,lng:141.309,tags:['1972 冬奥','市区30分钟'],
  d:'1972 年冬奥会赛场，札幌市区过去只要 30 分钟——下午放学上山滑两小时北海道粉雪，是这座城市的日常。'},
];
