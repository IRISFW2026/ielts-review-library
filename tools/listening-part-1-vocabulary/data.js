const lessons = [
['Restaurant Recommendations','C20T1','餐饮与购物',`fish|鱼肉|be keen on fish
roof|屋顶|have a drink on the roof
Spanish|西班牙的|Spanish food
vegetarian|素食的|vegetarian options
Audley|餐厅名 Audley|the Audley
hotel|酒店|at the top of a hotel
reviews|评论|read customer reviews
local|当地的|locally sourced ingredients
30|每人套餐价格|£30 per person
average|普通的，中等的|average-sized portions`],
['Help for Carers','C20T2','健康与照护',`break|休息|give the carer a break
time|时间|how much time it takes
shower|淋浴|help her have a shower
money|钱|deal with money
memory|记忆|loss of memory
lifting|抬起，抱起|help with lifting her
fall|跌倒|prevent a fall
taxi|出租车|the cost of a taxi
insurance|保险|car insurance
stress|压力|reduce stress`],
['Furniture Rental Companies','C20T3','房屋与租赁',`239|每月每间房租金上限|$239 per room per month
modern|现代的|modern furniture
lamp|灯|a free lamp
Aaron|人名 Aaron|Aaron and Oliver
damage|损坏|a fee for damage
electronic|电子的|electronic items
insurance|保险|have your own insurance
Space|租赁公司名 Space|Space Rentals
app|应用程序|check the app
exchanges|换货，复数|allow exchanges`],
['Advice on Family Visit','C20T4','出行与地点',`Kings|酒店名称组成部分|Kings Hotel
125|家庭房每晚的价格|£125 per night
walking|步行的|a walking tour
boat|船|a trip by boat
Tuesday|星期二|visit on Tuesday
space|太空|an exhibition about space
vegetarian|素食的|vegetarian food
2.30|午餐截止时刻|before 2.30 p.m.|2:30
75|最高折扣百分比|save up to 75 percent
port|港口|a view of the port`],
['Hinchingbrooke Country Park','','自然与户外',`69|公园面积数值|69 hectares
stream|小溪|a stream near a pond
data|数据|collect data about plants
map|地图|use a map and compass
visitors|访客，复数|park visitors
sounds|声音，复数|make sounds with natural materials
freedom|自由|a feeling of freedom
skills|技能，复数|learn new skills
4.95|每位儿童的价格|£4.95 per child
leaders|领队，复数|group leaders`],
['Guitar Group','','课程与活动',`Mathieson|姓氏 Mathieson|Gary Mathieson
beginners|初学者，复数|a class for beginners
college|学院|meet at the college
New|街名的一部分|New Street
11|周四上午开始的整点|at 11 on Thursday morning
instrument|乐器|a musical instrument
ear|耳朵，听觉|tune by ear
clapping|拍手|keep time by clapping
recording|录音|listen to a recording
alone|独自|play alone`],
['Medical Consultation','','健康与照护',`Atkinson|姓氏 Atkinson|Anu Atkinson
EL14 2BF|邮编|postcode EL14 2BF
Queens|道路专名|Queens Avenue
1986|出生年份|born in 1986
5|症状持续的天数|five days ago|five
flashing|闪烁的|flashing lights
bright|明亮的|bright light
Central|医院名称组成部分|Central Hospital
screen|屏幕|stare at a screen
strain|疲劳，劳损|eye strain`],
['AA Property Rentals','','房屋与租赁',`Forest|道路专名|Forest Road
07817983602|电话号码|contact number 07817983602
dentist|牙医|work as a dentist
unfurnished|不带家具的|an unfurnished apartment
doubles|双人卧室，复数|both bedrooms are doubles
1 November|所需入住日期|move in on 1 November|1st November
balcony|阳台|a flat with a balcony
garden|花园|have access to a garden
station|车站|near a station
kitchen|厨房|a large kitchen`],
['Second-hand Cars','','出行与地点',`light|车灯|a broken light
manager|经理|belong to the manager
automatic|自动挡的|an automatic model
tyres|轮胎，复数|a set of new tyres|tires
8|车龄的年数|eight years old|eight
Station|道路专名|Station Road
Thursday|星期四|on Thursday morning
Gerald|名 Gerald|ask for Gerald Smith
supermarket|超市|park by the supermarket
identification|身份证明|bring identification`],
['Nature Farm','','自然与户外',`Central|旅舍名称组成部分|Central Hostel
19|表格中填写的年龄|put nineteen on the form|nineteen
coast|海岸|near the coast
August|八月|start in August
hour|小时|be paid by the hour
mangoes|芒果，复数|pick mangoes
back|背部|a back injury
insurance|保险|medical insurance
trucks|卡车，复数|a licence to drive trucks
town|城镇|a nearby town`],
['Oyster Bay Sailing Club Courses','C21T1','课程与活动',`10|课程小组人数上限|a maximum of ten people|ten
weather|天气|understand the weather and tides
safety|安全|safety information
discount|折扣|a discount for members
dictionary|词典|a useful dictionary
certificate|证书|receive a course certificate
towel|毛巾|bring a towel
café|咖啡馆|there is a café at the club|cafe
videos|视频，复数|online training videos
lockers|储物柜，复数|store belongings in lockers`],
['Steynford College','C21T2','课程与活动',`13th January|1 月 13 日|on 13th January|13 January
48|课程价格|the course costs £48
pizza|披萨|make a pizza
India|印度|train in India
mirror|镜子|bring a mirror
6th April|4 月 6 日|on 6th April|6 April
natural|天然的|natural materials
67.50|课程价格|the course costs £67.50
shirt|衬衫|bring a shirt
hammer|锤子|use a hammer`],
['Ferry to Shetland Islands','C21T3','出行与地点',`Northern|渡轮公司名称组成部分|Northern Ferries
week|周|seven times a week
250|四人加一辆车的渡轮费用|just under £250
voucher|代金券|receive a voucher
window|窗户|a cabin with a window
books|书，复数|bring snacks and books
blanket|毯子|a blanket for the dog
dolphins|海豚，复数|see dolphins
Drum|城堡专名|Drum Castle
Italian|意大利的|an Italian restaurant`],
['Survey about shopping in Broadbeach','C21T4','餐饮与购物',`Leigh|姓氏 Leigh|Martyn Leigh
motorbike|摩托车|use his motorbike
hairdresser|理发店或理发师|visit the hairdresser
suit|西装|look for a new suit
laptop|笔记本电脑|collect a laptop after repair
Monday|星期一|go shopping on Monday
coffee|咖啡，泛指饮品|places selling coffee
books|书，复数|places to buy books
plants|植物，复数|like the plants best
cinema|电影院|the cinema is unnecessary`]
];
const extras = [
['餐饮与购物',3,`seafood|海鲜|order fresh seafood
salmon|鲑鱼|a grilled salmon fillet
prawns|大虾，复数|frozen prawns
fresh produce|新鲜农产品|shop for fresh produce
dairy products|乳制品|buy dairy products
frozen food|冷冻食品|the frozen food aisle
poultry|禽肉|meat and poultry
vegetarian options|素食选项|a range of vegetarian options
vegan|纯素的|vegan dishes
meat eater|吃肉的人|a meal for meat eaters
plant-based|植物性食材为主的|a plant-based meal
dietary requirements|饮食要求|ask about dietary requirements
customer reviews|顾客评论|read customer reviews
portion size|每份的分量|check the portion size
set lunch|午间套餐|order the set lunch
rating|评分|a five-star rating
value for money|性价比|good value for money
washing-up liquid|洗洁精|a bottle of washing-up liquid
laundry detergent|洗衣剂|buy laundry detergent
receipt|小票|keep the receipt
refund|退款|ask for a refund
warranty|保修|still under warranty`],
['餐饮与购物',2,`cod|鳕鱼|a cod fillet
tuna|金枪鱼|a tin of tuna
shellfish|贝类等水产|a shellfish allergy
fish fillet|鱼柳|a grilled fish fillet
pastries|糕点，复数|freshly baked pastries
cereal|谷物早餐|a box of cereal
pasta|意面|a packet of pasta
tinned tomatoes|番茄罐头|a tin of tomatoes
pescatarian|吃鱼但不吃其他肉类的人|a pescatarian diet
tofu|豆腐|grilled tofu
lentils|扁豆，复数|lentil soup
chickpeas|鹰嘴豆，复数|a chickpea salad
beans|豆类，复数|a can of beans
mushrooms|蘑菇，复数|grilled mushrooms
gluten-free|无麸质的|gluten-free bread
dairy-free|不含乳制品的|a dairy-free dessert
nut allergy|坚果过敏|mention a nut allergy
seasonal produce|时令果蔬|cook with seasonal produce
main course|主菜|order a main course
side dish|配菜|a vegetable side dish
dessert|甜点|a dessert menu
friendly service|友好的服务|praise the friendly service
mixed reviews|好坏参半的评论|get mixed reviews
overpriced|定价过高的|an overpriced meal
replacement|替换品|request a replacement
in stock|有现货|check if it is in stock
charger|充电器|a laptop charger
jacket|夹克，外套|buy a new jacket
uniform|制服|wear a uniform
stationery|文具|buy stationery
magazines|杂志，复数|a shop selling magazines
newspapers|报纸，复数|places to buy newspapers
Chinese cuisine|中国菜|a Chinese restaurant
Indian cuisine|印度菜|serve Indian food
Thai cuisine|泰国菜|try Thai food
Japanese cuisine|日本菜|a Japanese restaurant
Mexican cuisine|墨西哥菜|order Mexican food
Korean cuisine|韩国菜|try Korean food
Vietnamese cuisine|越南菜|a Vietnamese restaurant
French cuisine|法国菜|traditional French cuisine`],
['餐饮与购物',1,`mussels|贻贝，复数|a bowl of mussels
sardines|沙丁鱼，复数|tinned sardines
tapas|西班牙小食|order some tapas
paella|西班牙什锦饭|seafood paella
Mediterranean cuisine|地中海菜|a Mediterranean restaurant
Middle Eastern food|中东食物|try Middle Eastern food`],
['房屋与租赁',3,`rooftop|屋顶区域|a rooftop terrace
upstairs|在楼上，往楼上|go upstairs
downstairs|在楼下，往楼下|wait downstairs
ground floor|地面层|on the ground floor
first floor|英式英语中的地面层上一层|take the lift to the first floor
top floor|顶层|a restaurant on the top floor
flat|公寓，英式英语|rent a flat
apartment|公寓|a two-bedroom apartment
living room|客厅|a living room set
bedroom|卧室|a double bedroom
bathroom|浴室|an en-suite bathroom
furnished|配有家具的|a furnished flat
deposit|押金|pay a deposit
rent|租金|monthly rent`],
['房屋与租赁',2,`basement|地下室|in the basement
entrance|入口|meet by the entrance
lift|电梯|take the lift
stairs|楼梯|go up the stairs
landing|楼梯平台|on the landing
hallway|走廊|at the end of the hallway
dining room|餐厅，家中的用餐间|a separate dining room
garage|车库|an attached garage
patio|露台|sit out on the patio
tenancy agreement|租约|sign a tenancy agreement
utility bills|水电等账单|pay the utility bills
insurance policy|保险单|check your insurance policy
claim|理赔申请|make an insurance claim`],
['个人信息与地址',3,`first name|名|first name: Martyn
given name|名|enter your given name
last name|姓|last name: Leigh
surname|姓|spell your surname
family name|姓|write your family name
full name|全名|give your full name
postcode|邮编|confirm the postcode
house number|门牌号|write the house number
flat number|公寓号|give your flat number
Street|街|New Street
Road|路|Forest Road
Avenue|大道|Queens Avenue
Lane|巷，小路|turn into the lane
Drive|车道，道路名后缀|a house on Park Drive
address|地址|confirm your current address
contact number|联系电话|leave a contact number
occupation|职业|state your occupation
date of birth|出生日期|ask for your date of birth`],
['个人信息与地址',2,`middle name|中间名|provide a middle name
title|称谓|select a title, such as Ms or Dr
preferred name|偏好的称呼|enter your preferred name
emergency contact|紧急联系人|name an emergency contact
Close|常见于小路的道路名后缀|an address on Oak Close
Crescent|弧形道路名后缀|live on Park Crescent
Grove|道路名后缀|a house on Elm Grove
Terrace|道路名后缀|the entrance on Hill Terrace
Square|广场|meet in the town square
Way|道路名后缀|turn into Station Way
teacher|教师|work as a teacher
nurse|护士|work as a nurse
assistant|助理|a shop assistant`],
['日期与单位',3,`Wednesday|星期三|on Wednesday afternoon
Saturday|星期六|on Saturday morning
Sunday|星期日|on Sunday evening
Friday|星期五|this Friday
January|一月|in early January
February|二月|at the end of February
March|三月|in March
April|四月|in early April
May|五月|in late May
June|六月|at the beginning of June
July|七月|in July
September|九月|from September
October|十月|in October
November|十一月|on the first of November
December|十二月|in mid-December
gram|克|five hundred grams of flour
kilogram|千克|one kilogram of potatoes
kilo|千克，口语|two kilos of apples
weight|重量|check the weight
per kilo|每千克|the price per kilo
litre|升|a litre of water
millilitre|毫升|two hundred millilitres of milk
metre|米|three metres wide
centimetre|厘米|ten centimetres long
kilometre|千米|five kilometres away
square metre|平方米|an area of thirty square metres
hectare|公顷|sixty-nine hectares
per person|每人|the price per person
per night|每晚|the room rate per night
per hour|每小时|get paid per hour
per month|每月|pay rent per month
a pack of|一包|a pack of biscuits
a bag of|一袋|a bag of flour
a box of|一盒|a box of cereal
a pair of|一双或一副|a pair of shoes
a dozen|一打|a dozen eggs`],
['日期与单位',2,`weekday|工作日|on a weekday
weekend|周末|at the weekend
milligram|毫克|fifty milligrams
tonne|公吨|a tonne of material
net weight|净重|check the net weight
millimetre|毫米|three millimetres thick
a carton of|一纸盒|a carton of milk
a bottle of|一瓶|a bottle of water
a can of|一罐|a can of beans
a jug of|一壶|a jug of water
a bunch of|一串或一束|a bunch of grapes
a loaf of|一条|a loaf of bread
a slice of|一片|a slice of bread
a serving of|一份|a serving of vegetables`],
['出行与地点',2,`bus|公交车|take the bus
bike|自行车|go by bike
scooter|踏板车|ride a scooter
ferry|渡轮|catch a ferry
harbour|港湾，港口|walk around the harbour
library|图书馆|visit the library
pharmacy|药店|pick up medicine at the pharmacy
post office|邮局|go to the post office
car park|停车场|park in the car park
shopping centre|购物中心|an out-of-town shopping centre
hair salon|理发店，发廊|go to a hair salon
barber|理发师，常指男士理发师|go to the barber's
barbershop|理发店，常指男士理发店|a local barbershop
optician|验光师或眼镜店|make an appointment at the optician's
on the corner of|在拐角|on the corner of New Street
opposite|在对面|opposite the station
just past|刚过某处|just past the café
manual gearbox|手动变速箱|a car with a manual gearbox
test drive|试驾|arrange a test drive
driving licence|驾驶执照|bring a valid driving licence`],
['健康与照护',2,`blurred vision|视物模糊|experience blurred vision
appointment|预约|make an appointment
prescription|处方|collect a prescription
eye strain|眼疲劳|reduce eye strain
memory loss|记忆力下降|notice memory loss
back injury|背部受伤|recover from a back injury
medical insurance|医疗保险|take out medical insurance`],
['课程与活动',2,`instructor|教练|ask the instructor
equipment|设备或装备|bring your own equipment
changing rooms|更衣室|use the changing rooms
helmet|头盔|wear a helmet
life jacket|救生衣|put on a life jacket
toiletries|洗漱用品|pack a towel and toiletries
rhythm|节奏|keep a steady rhythm`],
['自然与户外',2,`lake|湖|walk around the lake
pond|池塘|fish in the pond
wetland|湿地|visit a wetland
shrubs|灌木，复数|plant low shrubs
greenery|绿色植物，绿植|enjoy the greenery
trees|树木，复数|plant new trees
flowers|花，复数|a garden full of flowers
hourly rate|时薪|ask about the hourly rate
shift|班次|work an early shift`]
];
const guides = [
['姓名与地址','first name / given name＝名，last name / surname / family name＝姓，full name＝全名，middle name＝中间名，title＝称谓。Martyn ___ 填 Leigh，___ Smith 填 Gerald。题面已有 Road 或 Avenue 时，写空里的专名。'],
['单位与数字','先划出印在框外的单位。£ ___ per person 填金额，___ hectares 填数字，paid by the ___ 填 hour。设置里可加入纯数字和邮编听写。'],
['词尾与复数','places selling coffee 中 many 修饰 places。books、plants、trucks、lockers 要保留词尾。原空词可在词库中按题号回查。'],
['动作与落空位置','C21T4 的 looking for a new ___ 对应 suit，collecting ___ after repair 对应 laptop。听到物品名后核对它属于哪个动作。']
];
