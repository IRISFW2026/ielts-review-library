const lessons = [
['Reclaiming Urban Rivers','C20T1','城市、交通与环境',`factories|工厂，复数|pollution from riverside factories
dead|失去生物活性的|declared biologically dead
whale|鲸|spot a whale in the river
apartments|公寓，复数|convert warehouses into apartments
park|公园|build a riverside park
art|艺术|display public art projects
beaches|海滩，复数|create temporary urban beaches
ferry|渡轮|travel by ferry
bikes|自行车，复数|deliver goods on electric bikes
drone|无人机|transport parcels by drone`,'reviews/2026-12-08/listening/part-4/reclaiming-urban-rivers/'],
['Developing Food Trends','C20T2','饮食、媒体与消费',`photos|照片，复数|share photos of food
vegan|纯素的|sales of vegan food brands
chefs|厨师，复数|celebrity chefs and food trends
journalists|新闻记者，复数|invite journalists to visit growers
health|健康|emphasise the health benefits
coffee|咖啡|promote oat milk in coffee shops
environment|环境|be concerned about the environment
reputation|声誉|strengthen the reputation of Norwegian seafood
price|价格|lead to an increase in its price
soil|土壤|result in poor-quality soil`,'reviews/2026-12-02/listening/part-4/developing-food-trends/'],
['Inclusive Design','C20T3','设计、设施与职场',`adaptation|改造，调整|use a product without adaptation
cognitive|认知的|people with cognitive difficulties
desks|书桌，复数|adjustable desks
taps|水龙头，复数|easy-to-use taps in public toilets
blue|蓝色|avoid using blue in interfaces
voice|语音，声音|give commands by voice
pregnant|怀孕的|seatbelts for pregnant women
shoulders|肩部，复数|fit properly around the shoulders
police|警察|protective equipment for police officers
temperature|温度|adjust the office temperature`,'reviews/2026-11-30/listening/part-4/inclusive-design/'],
['Chembe Bird Sanctuary','C20T4','动物、栖息地与保护',`rats|老鼠，复数|rats and other rodents
snakes|蛇，复数|be bitten by snakes
tourism|旅游业|boost the local economy through tourism
traffic|道路交通|be killed by road traffic
rain|雨，降雨|heavy rain near power lines
poison|毒害，动词|illegally poison wild birds
building|建筑物|provide a building for chickens
dog|狗|keep a dog near the chickens
noise|噪声，声响|make a noise
combination|组合|use a combination of methods`,'reviews/2026-11-26/listening/part-4/chembe-bird-sanctuary/'],
['Céide Fields','','考古、历史与研究',`walls|墙，复数|discover underground stone walls
son|儿子|his son became an archaeologist
fuel|燃料|dig for fuel in a peat bog
oxygen|氧气|preserved by a lack of oxygen
rectangular|长方形的|rectangular houses
lamps|灯，复数|make lamps from pots
family|家庭|support a large family
winter|冬天|provide shelter during winter
soil|土壤|a decline in soil quality
rain|雨，降雨|an increase in rain`,'reviews/2026-11-25/listening/part-4/ceide-fields/'],
['Tardigrades','C19T2','动物、栖息地与保护',`move|移动|named after the way they move
short|短的|a short, rounded body
discs|圆盘状结构，复数|adhesive discs for gripping|disks
oxygen|氧气|a fluid that carries oxygen
tube|管状结构|a mouth shaped like a tube
temperatures|温度，复数|survive extreme temperatures
protein|蛋白质|produce a protective protein
space|太空|survive in outer space
seaweed|海藻|draw fluid from seaweed
endangered|濒危的|classified as endangered`,'reviews/2026-11-24/listening/part-4/tardigrades/'],
['The Invasion of Plants','','植物、农业与土壤',`garden|花园|take over an entire garden
humans|人类，复数|spread by humans and birds
Europe|欧洲|native to Western and Central Europe
timber|木材|cause a decline in timber production
insects|昆虫，复数|use insects for biological control
Russia|俄罗斯|introduced to North America from Russia
flowers|花，复数|produce yellow flowers
smooth|光滑的|smooth dark-green leaves
migration|迁徙|spread seeds along migration routes
digestive|消化的|treat digestive problems`,'reviews/2026-11-10/listening/exam/the-invasion-of-plants/'],
['Pleasanton Town Market','','考古、历史与研究',`literature|文献|mention the market in historical literature||C
animals|动物，复数|sell farm animals at the market||C
development|发展|contribute to local development||B
transport|交通运输|a lack of viable transport||B
jail|监狱|use the clock tower as a jail||C
market|市场|look up the market in the reference section
interviews|访谈，复数|conduct interviews with local families|interview
useless|无用的|bias can make an interview useless
photographs|照片，复数|consult historical photographs
crime|犯罪|search the crime section of the newspaper archives`,'reviews/2026-11-10/listening/part-4/pleasanton-town-market/'],
['The Seahorses','','动物、栖息地与保护',`shallow|浅的|stretches of shallow water
grass|草，此处指某种海草|a specific kind of grass
plates|板状骨骼结构，复数|skin stretched over bony plates
crown|冠状结构|a crown on top of the head
shrimp|小虾|catch shrimp with a snout
salt|盐|regulate the salt level
currents|水流，复数|swept away by ocean currents
fishing|捕捞|a threat posed by fishing
stress|压力，应激|suffer from stress in captivity
disease|疾病|reduce the risk of disease`,'reviews/2026-11-06/listening/exam/the-seahorses/'],
['Organic Farming','','植物、农业与土壤',`sustainable|可持续的|sustainable farming practices
sales|销售额，销量|increase grocery sales
energy|能源，能量|reduce energy consumption
insects|昆虫，复数|control insects that damage crops
potatoes|土豆，复数|a fall in the yield of potatoes
10%|增幅相差十个百分点|an increase of 20% instead of 30%|10 percent
grass|草，牧草|organic grass production
crop yields|作物产量|achieve higher crop yields||A
wildlife|野生动物|provide a sanctuary for wildlife||C
consumer demand|消费者需求|depend on consumer demand||A`,'reviews/2026-11-06/listening/exam/organic-farming/'],
['Canadian Maple Syrup','','饮食、媒体与消费',`different|不同的|very different day and night temperatures
meat|肉|use maple syrup to cook meat
tradition|传统|a tradition of collecting sap
steam|蒸汽|hot stones produce steam
ice|冰|remove the layer of ice
medicine|药物，药|put syrup into various medicines
tax|税|remove the tax on sugar
insects|昆虫，复数|harvests affected by destructive insects
competition|竞争|face stiff competition
healthy|有益健康的|relatively healthy compared with corn syrup`,'reviews/2026-10-21/listening/part-4/canadian-maple-syrup/'],
['Sources of Rubber','C21T1','材料、加工与制造',`metal|金属|metal is essential to industry|metals
slow|慢的|a slow production process
demand|需求|demand for rubber
equator|赤道|grow in regions near the equator
recycle|回收再利用|difficult to recycle rubber
fungus|真菌|be affected by a fungus
weather|天气|plantations threatened by extreme weather
strong|坚固的，强的|synthetic rubber is less strong
roots|根，复数|extract rubber from dandelion roots
soil|土壤|dandelions can grow without rich soil`,'https://www.nextbandielts.com/ielts-listening-answers/sources-of-rubber']
];
const extras = [
['城市、交通与环境',3,`riverbank|河岸|walk along the riverbank
warehouse|仓库|convert a warehouse into housing
conversion|改造，转变|a warehouse conversion
public transport|公共交通|invest in public transport
freight|货运|move freight by water
barge|驳船|carry goods on a freight barge
pollution|污染|reduce water pollution
pollutants|污染物，复数|remove pollutants from the river
sewage|污水|treat sewage before discharge
water quality|水质|improve water quality
restoration|恢复，修复|river restoration works
pedestrian|行人|a pedestrian crossing
cycle lane|自行车道|install a protected cycle lane
congestion|交通拥堵|reduce traffic congestion
reclaim|重新利用，恢复|reclaim space for public use`],
['城市、交通与环境',2,`floodplain|洪泛平原|restore a natural floodplain
embankment|堤岸|strengthen the embankment
promenade|散步道|walk along the promenade
pier|码头，栈桥|board at the pier
footbridge|人行桥|cross the river using the footbridge
residential|居住的，住宅的|a residential area
commuter|通勤者|daily commuters
infrastructure|基础设施|upgrade infrastructure
emissions|排放，复数|cut carbon emissions
runoff|地表径流|prevent polluted runoff
wastewater|废水|treat industrial wastewater
wetland|湿地|restore a nearby wetland
heritage site|遗产地|protect a waterfront heritage site
urban redevelopment|城市再开发|a plan for urban redevelopment
electric bicycle|电动自行车|deliver parcels by electric bicycle
waterfront|滨水地带|develop the waterfront`],
['城市、交通与环境',1,`estuary|河口|tidal currents in the estuary
bollard|交通隔离桩|install removable bollards
quay|码头|goods unloaded at the quay`],
['饮食、媒体与消费',3,`plant-based|植物性食材为主的|plant-based alternatives
oat milk|燕麦奶|serve coffee with oat milk
vegetarian|素食的|a vegetarian diet
nutrition|营养|improve nutrition
nutritional value|营养价值|compare nutritional value
promotion|促销，推广|launch an online promotion
advertising|广告宣传|reduce spending on advertising
influential|有影响力的|influential celebrity chefs
brand|品牌|promote a new brand
consumer|消费者|consumer preferences
producer|生产者|a local food producer
supply|供应|increase the supply of organic food
market demand|市场需求|respond to market demand
cost|成本，费用|the cost of production
profit|利润|make a profit
sap|树液|collect sap in spring
syrup|糖浆|boil sap to make syrup`],
['饮食、媒体与消费',2,`dietary requirements|饮食要求|ask about dietary requirements
dairy-free|无乳制品的|a dairy-free alternative
gluten-free|无麸质的|gluten-free products
label|标签|read the nutrition label
whole grain|全谷物|whole grain products
quinoa|藜麦|grow quinoa for export
avocado|牛油果|promote avocado consumption
cod|鳕鱼|export high-quality cod
food trend|饮食潮流|follow a food trend
endorsement|推荐，代言|a celebrity endorsement
affordability|支付能力，可负担性|improve the affordability of food
retail|零售|retail prices
tariff|关税|remove an import tariff
levy|征税，税费|levy a tax on sugar
boil|煮沸|boil the liquid
freeze|结冰，冷冻|allow the water to freeze
evaporation|蒸发|concentrate the syrup by evaporation
sugar content|含糖量|measure the sugar content
calories|卡路里，复数|compare the number of calories
food security|食品供应安全|improve food security
processed food|加工食品|reduce reliance on processed food
seasonal produce|时令农产品|buy seasonal produce`],
['饮食、媒体与消费',1,`skrei|季节性洄游鳕鱼|Norwegian skrei exports
maple grove|枫树林|collect sap from a maple grove
shelf life|保质期|extend the product's shelf life`],
['设计、设施与职场',3,`inclusive design|包容性设计|apply inclusive design principles
universal design|通用设计|standards for universal design
accessible|无障碍的，便于使用的|accessible public facilities
accessibility|无障碍性，可及性|improve accessibility
adjustable|可调节的|an adjustable desk
wheelchair|轮椅|a ramp for wheelchair users
interface|界面|a clear user interface
keyboard|键盘|navigate with a keyboard
voice control|语音控制|operate the device with voice control
seatbelt|安全带|fasten a seatbelt
protective clothing|防护服|provide protective clothing
personal protective equipment|个人防护装备|wear personal protective equipment
ergonomic|符合人体工学的|an ergonomic workstation
temperature control|温度控制|install temperature control`],
['设计、设施与职场',2,`mobility|行动能力|users with limited mobility
impairment|功能障碍|people with a visual impairment
colour contrast|颜色对比|increase colour contrast
font size|字号|adjust the font size
touch screen|触摸屏|operate a touch screen
handrail|扶手|install a handrail
light switch|电灯开关|reach the light switch
faucet|水龙头，美式|turn on the faucet
lever|控制杆，把手|push the lever down
neck pain|颈痛|prevent neck pain
back support|背部支撑|a chair with back support
ventilation|通风|improve office ventilation
thermostat|恒温控制器|lower the thermostat
air conditioning|空调|adjust the air conditioning
goggles|护目镜|wear safety goggles
protective gloves|防护手套|put on protective gloves
emergency services|应急服务|contact the emergency services`],
['设计、设施与职场',1,`anthropometry|人体尺寸测量|use anthropometry in product design
speech recognition|语音识别|integrate speech recognition`],
['动物、栖息地与保护',3,`habitat|栖息地|protect a natural habitat
species|物种，单复数同形|protect endangered species
endanger|危及|endanger native wildlife
extinction|灭绝|face a risk of extinction
predator|捕食者|escape from predators
prey|猎物|catch its prey
rodents|啮齿动物，复数|control the number of rodents
bird of prey|猛禽|track birds of prey
captivity|圈养|breed in captivity
breeding|繁殖|a captive breeding programme
survival|生存|improve survival rates
conservation|保护|a conservation programme
hatch|孵化|eggs hatch in the pouch
pouch|育儿袋，囊|carry eggs in a pouch
salinity|盐度|regulate salinity
current|水流|a strong ocean current
resilient|耐受的，有韧性的|resilient under extreme conditions
shelter|庇护所，遮蔽处|provide shelter for animals`],
['动物、栖息地与保护',2,`pest|害虫，有害动物|control agricultural pests
wetland habitat|湿地栖息地|conserve wetland habitats
nesting site|筑巢地点|protect a nesting site
electrocution|电击伤亡|prevent electrocution near power lines
power lines|电线，复数|fly close to power lines
poultry|家禽，禽肉|protect poultry from predators
sanctuary|保护区，庇护所|visit a bird sanctuary
marine|海洋的|marine wildlife
seagrass|海草|live in seagrass beds
vegetation|植被|changes in coastal vegetation
fins|鳍，复数|swim by moving its fins
snout|口鼻部|catch prey with a long snout
bony plates|骨板，复数|protected by bony plates
hatchlings|刚孵化的幼体，复数|protect the hatchlings
biodiversity|生物多样性|conserve biodiversity
microscopic|显微可见的，极小的|a microscopic organism
claws|爪，复数|grip a surface with claws
dehydration|脱水|survive severe dehydration
radiation|辐射|exposure to radiation
extreme temperatures|极端温度|withstand extreme temperatures`],
['动物、栖息地与保护',1,`dorsal fin|背鳍|a distinctive dorsal fin
pectoral fins|胸鳍|move its pectoral fins
stylet|针状口器|a sharp stylet
anatomy|身体结构，解剖学|study the anatomy of a seahorse`],
['考古、历史与研究',3,`archaeologist|考古学家|an archaeologist excavates a site
archaeology|考古学|study archaeology
excavation|发掘|carry out an excavation
settlement|聚落|an ancient settlement
stone wall|石墙|uncover a buried stone wall
peat|泥炭|dig for peat as fuel
bog|沼泽|buried beneath a bog
preserve|保存，保护|preserve ancient objects
preservation|保存，保护|conditions for preservation
artefact|人工制品，文物|preserve archaeological artefacts
pottery|陶器|fragments of ancient pottery
reference section|参考资料区|look in the reference section
newspaper archives|报纸档案|consult newspaper archives
bias|偏见|identify bias in an interview
evidence|证据，不可数|collect historical evidence
source|资料来源|evaluate the reliability of a source
fieldwork|实地调查|carry out fieldwork`],
['考古、历史与研究',2,`buried|被埋藏的|buried under the surface
layer|层|a layer of peat
boundary|边界|mark a field boundary
grazing|放牧，吃草|restrict livestock grazing
circular|圆形的|a circular structure
square|正方形的|a square room
oval|椭圆形的|an oval opening
storage|储存|pots used for storage
chronology|年代顺序|establish the chronology
oral history|口述历史|record an oral history
primary source|一手资料|consult primary sources
reliable|可靠的|a reliable account
insufficient|不充分的|insufficient historical evidence
livestock|牲畜|trade livestock at the market
vendor|摊贩|local market vendors
rebellion|叛乱|a historical rebellion
defence|防御，英式拼写|fund public defence
landmark|地标|a well-known local landmark`],
['考古、历史与研究',1,`stratigraphy|地层学|use stratigraphy to study a site
carbon dating|碳定年|estimate age by carbon dating`],
['植物、农业与土壤',3,`invasive|入侵性的|invasive plant species
native|原产的，本土的|native to Europe
introduced|被引入的|introduced from another region
seed|种子|spread seeds over long distances
roots and shoots|根和芽|damage the roots and shoots
nutrients|养分，复数|compete for nutrients
soil fertility|土壤肥力|maintain soil fertility
erosion|侵蚀|reduce soil erosion
crop|作物|grow crops organically
yield|产量|increase crop yields
fertiliser|肥料，英式|apply organic fertiliser
pesticide|农药|use fewer pesticides
irrigation|灌溉|improve irrigation
harvest|收成，收获|a poor harvest
organic farming|有机农业|adopt organic farming methods
conventional farming|常规农业|compare conventional and organic farming
biological control|生物防治|use biological control against pests`],
['植物、农业与土壤',2,`shrub|灌木|plant native shrubs
hedge|树篱|grow a hedge along the boundary
bark|树皮|strip bark from a branch
berries|浆果，复数|birds eat the berries
foliage|枝叶，叶子总称|dense green foliage
seed dispersal|种子传播|dispersal by birds
moisture|水分|retain soil moisture
drought|干旱|survive prolonged drought
rainfall|降雨量|higher annual rainfall
compost|堆肥|add compost to the soil
fertile|肥沃的，有繁殖力的|fertile agricultural land
organic matter|有机质|increase organic matter
crop rotation|作物轮作|improve soil through crop rotation
aphids|蚜虫，复数|aphids damage crops
ladybirds|瓢虫，英式复数|ladybirds feed on aphids
woodland|林地|spread into nearby woodland
aggressive spread|快速侵占式扩散|prevent the aggressive spread of weeds`],
['植物、农业与土壤',1,`buckthorn|鼠李|distinguish common buckthorn from sea buckthorn
common broom|金雀花|control fruit-bearing common broom
barberry|小檗|manage invasive Japanese barberry`],
['材料、加工与制造',3,`raw materials|原材料|source raw materials
rubber|橡胶|extract natural rubber
latex|乳胶|collect latex from a rubber tree
synthetic|合成的|produce synthetic rubber
manufacture|制造|manufacture tyres
production|生产|increase production capacity
extraction|提取|the process of extraction
elastic|有弹性的|an elastic material
durable|耐用的|a durable product
strength|强度|assess the strength of the material
recycling|回收利用|improve rubber recycling
reuse|再次使用|reuse materials
processing|加工|a slower processing method
supply chain|供应链|diversify the supply chain`],
['材料、加工与制造',2,`tropical|热带的|a tropical climate
plantation|种植园|work on a rubber plantation
fungal disease|真菌性病害|damage caused by fungal disease
resistant|有抵抗力的|resistant to extreme weather
flexible|柔韧的，灵活的|a flexible material
hardness|硬度|measure the hardness
brittle|易碎的，发脆的|become brittle in cold conditions
layering|分层，叠层|use layering to add strength
additive|添加剂|a chemical additive
by-product|副产品|a by-product of manufacturing
waste|废弃物|reduce industrial waste
recyclable|可回收的|recyclable packaging
biodegradable|可生物降解的|a biodegradable alternative
dandelion|蒲公英|rubber extracted from dandelion roots`],
['材料、加工与制造',1,`vulcanisation|橡胶硫化|improve rubber through vulcanisation
composite|复合材料|a strong composite material`],
['讲座信号与同义替换',3,`lead to|导致|lead to a fall in crop yields
result in|造成，导致|result in poor-quality soil
contribute to|促成，有助于|contribute to local development
stem from|源于|stem from a lack of oxygen
due to|由于|decline due to extreme weather
pose a threat|构成威胁|pose a threat to native species
be swept away|被冲走|be swept away by ocean currents
be native to|原产于|be native to Europe
be introduced from|从某地引入|be introduced from Russia
be converted into|被改造成|be converted into apartments
help lower the risk|有助于降低风险|help lower the risk of disease
remain unchanged|保持不变|grass production remained unchanged
a decline in|……的下降|a decline in soil quality
an increase in|……的增加|an increase in rainfall
provide a sanctuary for|为……提供庇护|provide a sanctuary for wildlife
classified as|被归类为|classified as endangered
be responsible for|是……的原因|be responsible for much of the pollution
depend on|取决于|depend on consumer demand`],
['讲座信号与同义替换',2,`to begin with|首先|to begin with, consider soil fertility
in contrast|相比之下|in contrast, port traffic declined
as a result|结果是|as a result, crop yields fell
according to|据……所述|according to the report
evidence suggests|证据显示|evidence suggests a different explanation
there is no evidence of|没有……的证据|there is no evidence of winter shelters
on average|平均而言|on average, prices rose
subsequently|随后|the site was subsequently excavated
in captivity|在圈养环境中|survive in captivity
in the wild|在野外|survive in the wild
significantly|明显地，显著地|significantly less energy
compared with|与……相比|healthier compared with corn syrup
favourable conditions|有利条件|grow under favourable conditions`]
];
const guides = [
['先判断空格词形','注意题干中的限定词与结构。a decline in ___ quality 要找修饰 quality 的名词，be biologically ___ 需要形容词，a ___ of methods 需要单数名词。'],
['同一词在不同篇目里复现','soil 在 Developing Food Trends、Céide Fields 和 Sources of Rubber 中出现。oxygen 把 Céide Fields 的缺氧保存和 Tardigrades 的气体运输联系起来。词库保留每个题号。'],
['听清关系和词尾','native to 指原产地，introduced from 指引入来源。currents、temperatures、insects、walls 和 potatoes 的复数要保留。'],
['选择题的词汇练法','选择题练正确选项对应的英文表达，卡片标注原题字母。数字答案在设置里可单独加入练习。'],
['注意题目版本','The Seahorses 以你复习库的原文和答案为准。复习同主题的其他版本时，以各自的题干与录音核对。']
];
