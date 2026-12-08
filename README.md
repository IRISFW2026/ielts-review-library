# Iris 的雅思复习库

按时间、科目和主题查找复习内容。首页提供按时间、按主题与表格清单三种查看方式，并支持搜索和科目筛选。

[打开复习总览](https://irisfw2026.github.io/ielts-review-library/index.html)

## 命名规则

显示名称使用 `MMDD-科目-题型-English topic 中文主题`，例如 `1027-写作-大作文-Work-life balance 工作与生活平衡`。

日期优先依据材料文件名或材料标注；没有材料日期时，使用页面首次发布日期并在首页标注。技术更新日期不替代学习材料日期。目录包括年份，跨年不混淆。

## 目录结构

正式复习页放在 `reviews/YYYY-MM-DD/科目英文/题型英文/主题英文/index.html`。例如：

`reviews/2026-10-27/writing/task-2/work-life-balance/index.html`

`catalog.json` 是目录数据，记录日期依据、主题、路径和旧入口；首页使用同一份数据生成的内嵌快照，直接打开也能浏览。

根目录旧 HTML 文件保留为跳转入口。三篇阅读、四篇听力及五道小作文均按材料独立归档，原合集网址保留为篇目导航。可识别的旧篇目链接直接打开相应页面，并继续传递查询参数和章节锚点。

## 复习目录

| 日期 | 科目与题型 | 标准名称与链接 |
|---|---|---|
| 2026-12-08 | 听力 Part 1 | [1208-听力-Part 1-Restaurant Recommendations 餐厅推荐](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-08/listening/part-1/restaurant-recommendations/) |
| 2026-12-08 | 听力 Part 4 | [1208-听力-Part 4-Reclaiming Urban Rivers 城市河流再利用](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-08/listening/part-4/reclaiming-urban-rivers/) |
| 2026-12-08 | 听力 Part 3 | [1208-听力-Part 3-Loneliness 孤独感](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-08/listening/part-3/loneliness/) |
| 2026-12-08 | 听力 Part 2 | [1208-听力-Part 2-Edelman Pottery 埃德尔曼陶艺工坊](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-08/listening/part-2/edelman-pottery/) |
| 2026-12-02 | 听力 Part 3 | [1202-听力-Part 3-Human Geography Assignment 人文地理作业](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-02/listening/part-3/human-geography/) |
| 2026-12-02 | 听力 Part 1 | [1202-听力-Part 1-Help for Carers 照护者支持](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-02/listening/part-1/help-for-carers/) |
| 2026-12-02 | 听力 Part 2 | [1202-听力-Part 2-Elmley Volunteer Scheme 埃尔姆利志愿者计划](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-02/listening/part-2/elmley-volunteer-scheme/) |
| 2026-12-02 | 听力 Part 4 | [1202-听力-Part 4-Developing Food Trends 饮食潮流的形成](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-02/listening/part-4/developing-food-trends/) |
| 2026-12-01 | 阅读 模考 | [1201-阅读-模考-Georgia O'Keeffe 乔治娅·欧姬芙](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-01/reading/exam/georgia-okeeffe/) |
| 2026-12-01 | 阅读 模考 | [1201-阅读-模考-Adapting to the effects of climate change 适应气候变化的影响](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-01/reading/exam/adapting-to-the-effects-of-climate-change/) |
| 2026-12-01 | 阅读 模考 | [1201-阅读-模考-A new role for livestock guard dogs 牲畜护卫犬的新角色](https://irisfw2026.github.io/ielts-review-library/reviews/2026-12-01/reading/exam/a-new-role-for-livestock-guard-dogs/) |
| 2026-11-30 | 听力 Part 3 | [1130-听力-Part 3-Theatre Programmes 剧院节目册](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-30/listening/part-3/theatre-programmes/) |
| 2026-11-30 | 阅读 模考 | [1130-阅读-模考-Robots and us 机器人与我们](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-30/reading/exam/robots-and-us/) |
| 2026-11-30 | 听力 Part 4 | [1130-听力-Part 4-Inclusive Design 包容性设计](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-30/listening/part-4/inclusive-design/) |
| 2026-11-30 | 听力 Part 1 | [1130-听力-Part 1-Furniture Rental Companies 家具租赁公司](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-30/listening/part-1/furniture-rental-companies/) |
| 2026-11-30 | 阅读 模考 | [1130-阅读-模考-Frozen Food 冷冻食品](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-30/reading/exam/frozen-food/) |
| 2026-11-30 | 阅读 模考 | [1130-阅读-模考-Can the planet's coral reefs be saved? 地球上的珊瑚礁能获救吗？](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-30/reading/exam/coral-reefs/) |
| 2026-11-30 | 听力 Part 2 | [1130-听力-Part 2-Bidcaster Archaeological Dig 比德卡斯特考古发掘](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-30/listening/part-2/bidcaster-archaeological-dig/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Who Should Fund Public Art? 公共艺术应由谁资助](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/who-should-fund-public-art/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Watching the Same Films 全世界看同样的电影](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/watching-the-same-films/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Watching Films and TV Alone 独自观看影视节目](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/watching-films-and-tv-alone/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Travel to Untouched Places 前往未开发自然地区旅游](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/travel-to-untouched-places/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Spending Less Time at Home 待在家的时间越来越少](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/spending-less-time-at-home/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Scientific or Natural Food Production 科学种植与自然种植](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/scientific-or-natural-food-production/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Rewarding Excellence or Improvement 奖励优秀还是进步](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/rewarding-excellence-or-improvement/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Raising the Legal Driving Age 提高法定驾驶年龄](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/raising-the-legal-driving-age/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-The Purpose of Advertising 广告的目的](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/purpose-of-advertising/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Is Money the Best Workplace Motivator? 金钱是最大的工作动力吗](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/money-workplace-motivator/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Maths or Communication in Real Life 数学与沟通的现实价值](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/maths-or-communication-in-real-life/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Laws That Are Hard to Enforce 难以执行的法律](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/laws-that-are-hard-to-enforce/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Group Study or Self-Study 小组学习与自主学习](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/group-study-or-self-study/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Frequent New Product Versions 产品频繁推出新版本](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/frequent-new-product-versions/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Everyday Stress 日常生活压力](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/everyday-stress/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-English-Medium Education 英语作为教学语言](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/english-medium-education/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Economic Growth or Protecting Nature 经济发展与自然保护](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/economic-growth-or-protecting-nature/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Competition or Cooperation 竞争与合作](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/competition-or-cooperation/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Coaching or Natural Talent in Sport 教练与运动天赋](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/coaching-or-natural-talent-in-sport/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Age and Job Applications 年龄与招聘](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/age-and-job-applications/) |
| 2026-11-27 | 写作 大作文 | [1127-写作-大作文-Access to Communication Technology 通信技术的普及与数字鸿沟](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-27/writing/task-2/access-to-communication-technology/) |
| 2026-11-26 | 阅读 模考 | [1126-阅读-模考-Why We Need Silence 我们为什么需要安静](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-26/reading/practice/why-we-need-silence/) |
| 2026-11-26 | 阅读 模考 | [1126-阅读-模考-The World of Sugar 糖的世界](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-26/reading/practice/the-world-of-sugar/) |
| 2026-11-26 | 听力 Part 3 | [1126-听力-Part 3-Handwriting 手写的益处与挑战](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-26/listening/part-3/handwriting/) |
| 2026-11-26 | 听力 Part 1 | [1126-听力-Part 1-Advice on Family Visit 亲友来访建议](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-26/listening/part-1/family-visit/) |
| 2026-11-26 | 听力 Part 2 | [1126-听力-Part 2-City Football Club 城市足球俱乐部](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-26/listening/part-2/city-football-club/) |
| 2026-11-26 | 听力 Part 4 | [1126-听力-Part 4-Chembe Bird Sanctuary 钦贝鸟类保护区](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-26/listening/part-4/chembe-bird-sanctuary/) |
| 2026-11-25 | 听力 Part 2 | [1125-听力-Stanthorpe Twinning Association 斯坦索普城镇结对协会](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-25/listening/part-2/stanthorpe-twinning-association/) |
| 2026-11-25 | 听力 Part 1 | [1125-听力-Hinchingbrooke Country Park 欣钦布鲁克乡村公园](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-25/listening/part-1/hinchingbrooke-country-park/) |
| 2026-11-25 | 听力 Part 3 | [1125-听力-Food Trends 食品趋势](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-25/listening/part-3/food-trends/) |
| 2026-11-25 | 听力 Part 4 | [1125-听力-Céide Fields 塞德田野遗址](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-25/listening/part-4/ceide-fields/) |
| 2026-11-25 | 听力 Part 2 | [1125-听力-Accommodation Options 住宿选择](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-25/listening/part-2/accommodation-options/) |
| 2026-11-24 | 听力 Part 4 | [1124-听力-Tardigrades 水熊虫](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-24/listening/part-4/tardigrades/) |
| 2026-11-24 | 听力 Part 3 | [1124-听力-Recycling Footwear 鞋类回收](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-24/listening/part-3/recycling-footwear/) |
| 2026-11-24 | 阅读 模考 | [1124-阅读-模考-Mapungubwe 马蓬古布韦王国](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-24/reading/practice/mapungubwe/) |
| 2026-11-24 | 听力 Part 2 | [1124-听力-Lifeboat Volunteers 救生艇志愿者](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-24/listening/part-2/lifeboat-volunteers/) |
| 2026-11-24 | 听力 Part 1 | [1124-听力-Guitar Group 吉他学习小组](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-24/listening/part-1/guitar-group/) |
| 2026-11-23 | 阅读 真题 | [1123-阅读-真题-The Brassica Family 芸薹类植物](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-23/reading/practice/the-brassica-family/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Weekly Working Hours in Four European Countries 四个欧洲国家工业部门每周工作时长分布（2002）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/weekly-working-hours-in-four-european-countries/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-US Households by Annual Income, 2007, 2011 and 2015 美国家庭年收入分布](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/us-households-by-annual-income-2007-2011-and-2015/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-University Campus: Current and Planned Layout 大学校园现状与未来规划地图](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/university-campus-current-and-planned-layout/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-The Formation of Rain-shadow Deserts 雨影沙漠的形成](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/the-formation-of-rain-shadow-deserts/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Shop Closures and Openings, 2011–2018 店铺关闭与开业数量](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/shop-closures-and-openings-2011-2018/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Shalton Village in 1990 and 2010 Shalton村庄1990年与2010年地图变化](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/shalton-village-in-1990-and-2010/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Recycling of Aluminium Cans 铝罐回收循环流程](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/recycling-of-aluminium-cans/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Reasons for Choosing a University 英国大学择校原因（1997与2007）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/reasons-for-choosing-a-university/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Production of Olive Oil 橄榄油生产流程](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/production-of-olive-oil/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Potato Consumption and Production by Region 2006年不同地区的马铃薯消费与产量](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/potato-consumption-and-production-by-region/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Porth Harbour in 2000 and Today 波思港2000年至今的变化](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/porth-harbour-in-2000-and-today/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Population of New York City and Its Districts, 1800–2000 纽约市及各区人口变化](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/population-of-new-york-city-and-its-districts-1800-2000/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Police Budget 2017–2018 2017至2018年警务预算](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/police-budget-2017-2018/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Percentage of the Population Living in Cities in Four Asian Countries 亚洲四国城市人口占比](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/percentage-of-the-population-living-in-cities-in-four-asian-countries/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Participants in Activities at a Melbourne Social Centre, 2000–2020 墨尔本社交中心活动参与人数](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/participants-in-activities-at-a-melbourne-social-centre-2000-2020/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Occupational Profiles in Ashby and the UK Ashby小镇与英国整体的职业分布（2008）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/occupational-profiles-in-ashby-and-the-uk/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Number of Jobs in Four US Economic Sectors, 1960–2020 美国四行业就业岗位](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/number-of-jobs-in-four-us-economic-sectors-1960-2020/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Number of Doctors in Australia: Gender and Nationality (Version B) 澳大利亚医生人数、性别与国籍（B版）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/number-of-doctors-in-australia-gender-and-nationality-version-b/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Number of Cars in Three UK Regions 英国三个地区的汽车数量（1998—2008）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/number-of-cars-in-three-uk-regions/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Norbiton Industrial Area: Existing Site and Future Development 诺比顿工业区现状与未来开发](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/norbiton-industrial-area-existing-site-and-future-development/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Location and Types of Dance Classes 舞蹈课地点与类型](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/location-and-types-of-dance-classes/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Little Chalfont Library 小查尔方特图书馆](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/little-chalfont-library/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-How Bamboo Fabric Is Made 竹纤维布料制作](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/how-bamboo-fabric-is-made/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Government Spending as a Percentage of GDP 政府在三个领域的支出占GDP比例（2000—2025）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/government-spending-as-a-percentage-of-gdp/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Central Library: 20 Years Ago and Today 中央图书馆二十年前与现在](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/central-library-20-years-ago-and-today/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Categories of Library Users and User Satisfaction 图书馆用户构成与满意度](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/categories-of-library-users-and-user-satisfaction/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Café Before and After Redesign 咖啡馆改造前后](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/caf-before-and-after-redesign/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Biofuel Production: How Ethanol Is Made 生物燃料乙醇生产](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/biofuel-production-how-ethanol-is-made/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Beechwood Farm in 1950 and Today 比奇伍德农场的今昔变化](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/beechwood-farm-in-1950-and-today/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Average Weekly Spending by Families in 1968 and 2018 家庭每周开支](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/average-weekly-spending-by-families-in-1968-and-2018/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Average Retirement Age in Six Countries 六国男女平均退休年龄（2004与2008）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/average-retirement-age-in-six-countries/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Average Monthly Change in Copper, Nickel and Zinc Prices in 2014 2014年铜镍锌价格月度变动](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/average-monthly-change-in-copper-nickel-and-zinc-prices-in-2014/) |
| 2026-11-20 | 写作 Task 1 | [1120-写作-Task 1-Actual and Predicted Population in Three Cities 三座城市实际与预测人口（百万）](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-20/writing/task-1/actual-and-predicted-population-in-three-cities/) |
| 2026-11-11 | 阅读 真题 | [1111-阅读-真题-Global Warming in New Zealand 新西兰的全球变暖](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-11/reading/exam/global-warming-in-new-zealand/) |
| 2026-11-11 | 写作 Task 1 | [1111-写作-Task 1-Doctors in Australia 澳大利亚医生](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-11/writing/task-1/doctor-in-australia/) |
| 2026-11-11 | 听力 Part 3 | [1111-听力-Computer Labs 大学电脑机房](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-11/listening/part-3/computer-labs/) |
| 2026-11-10 | 听力 Part 4 | [1110-听力-The Invasion of Plants 植物入侵](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-10/listening/exam/the-invasion-of-plants/) |
| 2026-11-10 | 听力 Part 4 | [1110-听力-Pleasanton Town Market 普莱森顿镇集市](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-10/listening/part-4/pleasanton-town-market/) |
| 2026-11-09 | 阅读 真题 | [1109-阅读-真题-Unlocking the Mystery of Dreams 揭开梦境之谜](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-09/reading/exam/unlocking-the-mystery-of-dreams/) |
| 2026-11-09 | 阅读 真题 | [1109-阅读-真题-Can Hurricanes Be Moderated or Diverted? 飓风能否被减弱或改变方向？](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-09/reading/exam/can-hurricanes-be-moderated-or-diverted/) |
| 2026-11-06 | 阅读 真题 | [1106-阅读-真题-What the Managers Really Do? 管理者究竟做什么？](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-06/reading/exam/what-the-managers-really-do/) |
| 2026-11-06 | 听力 Part 4 | [1106-听力-The Seahorses 海马](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-06/listening/exam/the-seahorses/) |
| 2026-11-06 | 听力 Part 4 | [1106-听力-Organic farming 有机农业](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-06/listening/exam/organic-farming/) |
| 2026-11-06 | 阅读 真题 | [1106-阅读-真题-Honeybee in trouble 陷入困境的蜜蜂](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-06/reading/exam/honeybee-in-trouble/) |
| 2026-11-05 | 口语 模考 | [1105-口语-模考-Growing Vegetables & Sports 种植蔬菜与体育](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-05/speaking/mock/growing-vegetables-sports/) |
| 2026-11-03 | 阅读 真题 | [1103-阅读-真题-Class Size Effects 班级规模的影响](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-03/reading/exam/class-size-effects/) |
| 2026-11-02 | 写作 Task 1 | [1102-写作-Task 1-University Development 大学校园规划](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-02/writing/task-1/university-development/) |
| 2026-11-02 | 听力 Part 2 | [1102-听力-Fitchton Railway Station 铁路车站](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-02/listening/exam/fitchton-railway-station/) |
| 2026-11-02 | 听力 Part 3 | [1102-听力-Fashion Project On Jeans 牛仔裤时尚项目](https://irisfw2026.github.io/ielts-review-library/reviews/2026-11-02/listening/exam/fashion-project-on-jeans/) |
| 2026-10-29 | 口语 模考 | [1029-口语-模考-Emails & Buildings 邮件与建筑](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-29/speaking/mock/emails-buildings/) |
| 2026-10-27 | 写作 大作文 | [1027-写作-大作文-Work-life balance 工作与生活平衡](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-27/writing/task-2/work-life-balance/) |
| 2026-10-27 | 听力 Part 1 | [1027-听力-AA Property Rentals 公寓租赁](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-27/listening/part-1/aa-property-rentals/) |
| 2026-10-26 | 阅读 真题 | [1026-阅读-真题-Why don’t we sleep 我们为什么不睡觉](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-26/reading/exam/why-dont-we-sleep/) |
| 2026-10-26 | 听力 Part 1 | [1026-听力-Second-hand Cars 二手车咨询](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-26/listening/part-1/second-hand-cars/) |
| 2026-10-26 | 听力 Part 3 | [1026-听力-Drama & Voice Coaching 戏剧声音指导](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-26/listening/part-3/drama-voice-coaching/) |
| 2026-10-24 | 写作 Task 1 | [1024-写作-Task 1-Young Population and Where They Live 年轻人口与居住分布](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-24/writing/task-1/young-population-and-residence/) |
| 2026-10-24 | 写作 Task 1 | [1024-写作-Task 1-University Student Commuting 大学生通勤](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-24/writing/task-1/university-student-commuting/) |
| 2026-10-24 | 写作 Task 1 | [1024-写作-Task 1-TV Centre Layout 电视中心布局](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-24/writing/task-1/tv-centre-layout/) |
| 2026-10-24 | 写作 Task 1 | [1024-写作-Task 1-Plastic Bottle Recycling 塑料瓶回收](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-24/writing/task-1/plastic-bottle-recycling/) |
| 2026-10-24 | 写作 Task 1 | [1024-写作-Task 1-Course Ratings 课程评价](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-24/writing/task-1/course-ratings/) |
| 2026-10-24 | 阅读 模考 | [1024-阅读-模考-Artificial Intelligence 人工智能](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-24/reading/practice/artificial-intelligence/) |
| 2026-10-24 | 阅读 模考 | [1024-阅读-模考-Ambergris 龙涎香](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-24/reading/practice/ambergris/) |
| 2026-10-23 | 写作 Task 1 | [1023-写作-Task 1-Town Population 英国小镇人口](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-23/writing/task-1/town-population/) |
| 2026-10-23 | 口语 模考 | [口语模考，Speaking Studio](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-23/speaking/mock/speaking-studio/) |
| 2026-10-22 | 写作 Task 1 | [1022-写作-Task 1-Australia Employment 澳大利亚就业占比](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-22/writing/task-1/australia-employment/) |
| 2026-10-21 | 听力 Part 2 | [1021-听力-Vacation Jobs 假期工作](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-21/listening/part-2/vacation-jobs/) |
| 2026-10-21 | 听力 Part 1 | [1021-听力-Nature Farm 果园求职](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-21/listening/part-1/nature-farm/) |
| 2026-10-21 | 听力 Part 4 | [1021-听力-Canadian Maple Syrup 加拿大枫糖浆](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-21/listening/part-4/canadian-maple-syrup/) |
| 2026-10-20 | 阅读 真题 | [1020-阅读-真题-The Spread of the Water Hyacinth 水葫芦的蔓延](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/reading/practice/the-spread-of-the-water-hyacinth/) |
| 2026-10-20 | 阅读 模考 | [1020-阅读-模考-Saving the saiga 拯救高鼻羚羊](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/reading/practice/saving-the-saiga/) |
| 2026-10-20 | 阅读 模考 | [1020-阅读-模考-Rethinking the Past 重新审视史前历史](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/reading/practice/rethinking-the-past/) |
| 2026-10-20 | 阅读 模考 | [1020-阅读-模考-The Kākāpō 鸮鹦鹉](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/reading/practice/kakapo/) |
| 2026-10-20 | 听力 Part 3 | [1020-听力-How Babies and Children Learn 婴幼儿如何学习](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/listening/part-3/how-babies-and-children-learn/) |
| 2026-10-20 | 阅读 模考 | [1020-阅读-模考-Do animals dream? 动物会做梦吗](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/reading/practice/do-animals-dream/) |
| 2026-10-20 | 阅读 模考 | [1020-阅读-模考-The Davies Sisters 戴维斯姐妹](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/reading/practice/davies-sisters/) |
| 2026-10-20 | 阅读 模考 | [1020-阅读-模考-The problems of getting around the city of Dar es Salaam 达累斯萨拉姆的城市交通问题](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-20/reading/practice/dar-es-salaam/) |
| 2026-10-19 | 阅读 模考 | [1019-阅读-模考-Robot Umpires 机器人裁判](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-19/reading/practice/robot-umpires/) |
| 2026-10-19 | 阅读 模考 | [1019-阅读-模考-Procrastination 拖延](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-19/reading/practice/procrastination/) |
| 2026-10-16 | 阅读 模考 | [1016-阅读-模考-Manatees 海牛](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-16/reading/practice/manatees/) |
| 2026-10-11 | 阅读 精读 | [1011-阅读-精读-Termite Mounds 白蚁丘](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-11/reading/close-reading/termite-mounds/) |
| 2026-10-06 | 口语 Part 1 | [1006-口语-Part 1-Singing 唱歌](https://irisfw2026.github.io/ielts-review-library/reviews/2026-10-06/speaking/part-1/singing/) |
| 2026-09-30 | 阅读 模考 | [0930-阅读-模考-Survivor’s Story 幸存者的故事](https://irisfw2026.github.io/ielts-review-library/reviews/2026-09-30/reading/practice/survivors-story/) |
| 2026-09-30 | 阅读 模考 | [0930-阅读-模考-Humans and Food 人类与食物](https://irisfw2026.github.io/ielts-review-library/reviews/2026-09-30/reading/practice/humans-and-food/) |
| 2026-09-30 | 阅读 模考 | [0930-阅读-模考-How they move 过山车如何运行](https://irisfw2026.github.io/ielts-review-library/reviews/2026-09-30/reading/practice/how-they-move/) |

## 更新约定

用户已确认本结构为所有后续复习链接的默认标准。每次新增或修订专题，都应同步更新目录与首页入口；具体步骤见 [AGENTS.md](AGENTS.md)。

更新 `catalog.json` 并确认专题页面已保存后，运行：

```bash
node scripts/build-catalog.mjs
node scripts/build-catalog.mjs --check
```

脚本自动同步标准名称、排序、首页数据、科目数量、最新入口及本文件目录。新增页面和目录更新应在同次发布中提交。

新增内容时，同步更新目录数据和首页快照；同一材料的修订保留现有专题地址。日期有新证据时，再更新归档并保留原地址跳转。更新后检查首页筛选、专题返回导航、旧书签和发布状态。

## 练习记录

专题迁移沿用原来的 localStorage 键与词句 ID，同一浏览器中的现有进度继续使用。记录不会自动跨设备同步，清理浏览器或更换设备前请从练习页导出备份。朗读依赖浏览器和设备提供的英语音色；部分页面另有在线词典发音选项。

整理日期为2026年10月27日。


## Speaking 2026 迁入

原 `IRISFW2026/speaking2026` 仓库中的两个独立页面已经归入本库：

- Speaking Studio：自定义Part 1至3题目、限时模考、整场原始录音、分题时间轴、Part 2提纲和ZIP导出。
- Singing：2026年10月6日的9道Part 1问答、纠错、关键词和跟读。

原网址保留为跳转入口。两库的GitHub Pages使用同一域名，模考工具继续沿用原localStorage键；页面不上传或迁入用户录音。录音仍需在刷新或关闭前导出。详见 [迁移记录](docs/speaking-migration.md)。
