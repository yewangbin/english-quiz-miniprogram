/**
 * 词库数据 — 沪教版英语 1~6 年级上下册 + 典范英语
 * 从原 HTML 版完整迁移
 */

// 一年级上册
const WORD_BANK_1U = [
  { cn: '你好', en: 'hello' }, { cn: '嗨', en: 'hi' }, { cn: '再见', en: 'goodbye' },
  { cn: '早上好', en: 'good morning' }, { cn: '下午好', en: 'good afternoon' },
  { cn: '一', en: 'one' }, { cn: '二', en: 'two' }, { cn: '三', en: 'three' },
  { cn: '四', en: 'four' }, { cn: '五', en: 'five' }, { cn: '六', en: 'six' },
  { cn: '红色', en: 'red' }, { cn: '蓝色', en: 'blue' }, { cn: '绿色', en: 'green' },
  { cn: '黄色', en: 'yellow' }, { cn: '白色', en: 'white' }, { cn: '黑色', en: 'black' },
  { cn: '猫', en: 'cat' }, { cn: '狗', en: 'dog' }, { cn: '鸟', en: 'bird' },
  { cn: '鱼', en: 'fish' }, { cn: '兔子', en: 'rabbit' },
  { cn: '脸', en: 'face' }, { cn: '眼睛', en: 'eye' }, { cn: '耳朵', en: 'ear' },
  { cn: '鼻子', en: 'nose' }, { cn: '嘴巴', en: 'mouth' },
  { cn: '书', en: 'book' }, { cn: '钢笔', en: 'pen' }, { cn: '铅笔', en: 'pencil' },
  { cn: '尺子', en: 'ruler' }, { cn: '书包', en: 'bag' },
  { cn: '苹果', en: 'apple' }, { cn: '香蕉', en: 'banana' }, { cn: '橙子', en: 'orange' },
  { cn: '梨', en: 'pear' }
]

// 一年级下册
const WORD_BANK_1D = [
  { cn: '爸爸', en: 'daddy' }, { cn: '妈妈', en: 'mummy' }, { cn: '爷爷', en: 'grandpa' },
  { cn: '奶奶', en: 'grandma' }, { cn: '男孩', en: 'boy' }, { cn: '女孩', en: 'girl' },
  { cn: '朋友', en: 'friend' }, { cn: '玩具熊', en: 'teddy' }, { cn: '球', en: 'ball' },
  { cn: '洋娃娃', en: 'doll' }, { cn: '自行车', en: 'bicycle' },
  { cn: '冰淇淋', en: 'ice cream' }, { cn: '糖果', en: 'sweet' }, { cn: '饼干', en: 'biscuit' },
  { cn: '牛奶', en: 'milk' }, { cn: '水', en: 'water' },
  { cn: '热的', en: 'hot' }, { cn: '冷的', en: 'cold' }, { cn: '晴天', en: 'sunny' },
  { cn: '下雨', en: 'rainy' }, { cn: '下雪', en: 'snowy' },
  { cn: '春天', en: 'spring' }, { cn: '夏天', en: 'summer' }, { cn: '秋天', en: 'autumn' },
  { cn: '冬天', en: 'winter' }, { cn: '花', en: 'flower' }, { cn: '草', en: 'grass' },
  { cn: '树', en: 'tree' }, { cn: '青蛙', en: 'frog' }, { cn: '鸭子', en: 'duck' },
  { cn: '小鸡', en: 'chick' }, { cn: '帽子', en: 'hat' }, { cn: '鞋子', en: 'shoe' },
  { cn: '袜子', en: 'sock' }, { cn: 'T恤', en: 'T-shirt' },
  { cn: '喜欢', en: 'like' }, { cn: '玩', en: 'play' }, { cn: '跑', en: 'run' },
  { cn: '跳', en: 'jump' }, { cn: '吃', en: 'eat' }, { cn: '喝', en: 'drink' }
]

// 二年级上册
const WORD_BANK_2U = [
  { cn: '七', en: 'seven' }, { cn: '八', en: 'eight' }, { cn: '九', en: 'nine' },
  { cn: '十', en: 'ten' }, { cn: '我', en: 'I' }, { cn: '你', en: 'you' },
  { cn: '他', en: 'he' }, { cn: '她', en: 'she' },
  { cn: '大的', en: 'big' }, { cn: '小的', en: 'small' }, { cn: '长的', en: 'long' },
  { cn: '短的', en: 'short' }, { cn: '高的', en: 'tall' }, { cn: '矮的', en: 'short' },
  { cn: '胖的', en: 'fat' }, { cn: '瘦的', en: 'thin' },
  { cn: '猴子', en: 'monkey' }, { cn: '熊猫', en: 'panda' }, { cn: '老虎', en: 'tiger' },
  { cn: '大象', en: 'elephant' }, { cn: '狮子', en: 'lion' }, { cn: '熊', en: 'bear' },
  { cn: '斑马', en: 'zebra' }, { cn: '老师', en: 'teacher' }, { cn: '同学', en: 'classmate' },
  { cn: '几岁', en: 'how old' }, { cn: '多少', en: 'how many' },
  { cn: '星期', en: 'week' }, { cn: '今天', en: 'today' }, { cn: '明天', en: 'tomorrow' },
  { cn: '早上', en: 'morning' }, { cn: '下午', en: 'afternoon' }, { cn: '晚上', en: 'evening' },
  { cn: '上学', en: 'go to school' }, { cn: '回家', en: 'go home' },
  { cn: '读', en: 'read' }, { cn: '写', en: 'write' }, { cn: '画', en: 'draw' },
  { cn: '唱歌', en: 'sing' }, { cn: '跳舞', en: 'dance' },
  { cn: '公园', en: 'park' }, { cn: '动物园', en: 'zoo' }, { cn: '学校', en: 'school' },
  { cn: '蛋糕', en: 'cake' }, { cn: '面包', en: 'bread' }, { cn: '鸡蛋', en: 'egg' },
  { cn: '面条', en: 'noodle' }, { cn: '午饭', en: 'lunch' }, { cn: '晚饭', en: 'dinner' }
]

// 二年级下册
const WORD_BANK_2D = [
  { cn: '手表', en: 'watch' }, { cn: '时钟', en: 'clock' },
  { cn: '起床', en: 'get up' }, { cn: '睡觉', en: 'go to bed' },
  { cn: '吃早餐', en: 'have breakfast' }, { cn: '去上学', en: 'go to school' },
  { cn: '回家', en: 'come home' },
  { cn: '星期一', en: 'Monday' }, { cn: '星期二', en: 'Tuesday' },
  { cn: '星期三', en: 'Wednesday' }, { cn: '星期四', en: 'Thursday' },
  { cn: '星期五', en: 'Friday' }, { cn: '星期六', en: 'Saturday' },
  { cn: '星期天', en: 'Sunday' },
  { cn: '公共汽车', en: 'bus' }, { cn: '小汽车', en: 'car' }, { cn: '飞机', en: 'plane' },
  { cn: '轮船', en: 'ship' }, { cn: '火车', en: 'train' }, { cn: '步行', en: 'walk' },
  { cn: '骑', en: 'ride' },
  { cn: '毛衣', en: 'sweater' }, { cn: '夹克', en: 'jacket' }, { cn: '连衣裙', en: 'dress' },
  { cn: '短裤', en: 'shorts' }, { cn: '披风', en: 'cape' }, { cn: '围巾', en: 'scarf' },
  { cn: '手套', en: 'glove' },
  { cn: '风', en: 'wind' }, { cn: '云', en: 'cloud' }, { cn: '雨', en: 'rain' },
  { cn: '雪', en: 'snow' }, { cn: '太阳', en: 'sun' },
  { cn: '高兴的', en: 'happy' }, { cn: '伤心的', en: 'sad' }, { cn: '生气的', en: 'angry' },
  { cn: '累的', en: 'tired' }, { cn: '害怕的', en: 'afraid' },
  { cn: '足球', en: 'football' }, { cn: '篮球', en: 'basketball' },
  { cn: '乒乓球', en: 'table tennis' }, { cn: '游泳', en: 'swim' },
  { cn: '滑冰', en: 'skate' }, { cn: '放风筝', en: 'fly a kite' },
  { cn: '野餐', en: 'picnic' }, { cn: '露营', en: 'camp' }, { cn: '划船', en: 'row a boat' }
]

// 三年级上册
const WORD_BANK_3U = [
  { cn: '你好', en: 'hello' }, { cn: '嗨', en: 'hi' }, { cn: '再见', en: 'goodbye' },
  { cn: '早上好', en: 'good morning' }, { cn: '下午好', en: 'good afternoon' },
  { cn: '爸爸', en: 'father' }, { cn: '妈妈', en: 'mother' }, { cn: '哥哥/弟弟', en: 'brother' },
  { cn: '姐姐/妹妹', en: 'sister' }, { cn: '爷爷', en: 'grandpa' }, { cn: '奶奶', en: 'grandma' },
  { cn: '手臂', en: 'arm' }, { cn: '腿', en: 'leg' }, { cn: '手', en: 'hand' },
  { cn: '头', en: 'head' },
  { cn: '兔子', en: 'rabbit' }, { cn: '鸭子', en: 'duck' }, { cn: '猪', en: 'pig' },
  { cn: '熊', en: 'bear' }, { cn: '老虎', en: 'tiger' }, { cn: '大象', en: 'elephant' },
  { cn: '狮子', en: 'lion' },
  { cn: '蛋糕', en: 'cake' }, { cn: '面包', en: 'bread' }, { cn: '牛奶', en: 'milk' },
  { cn: '水', en: 'water' }, { cn: '鸡蛋', en: 'egg' }, { cn: '米饭', en: 'rice' },
  { cn: '面条', en: 'noodles' }, { cn: '鸡肉', en: 'chicken' }, { cn: '冰激凌', en: 'ice cream' },
  { cn: '读', en: 'read' }, { cn: '写', en: 'write' }, { cn: '画', en: 'draw' },
  { cn: '唱歌', en: 'sing' }, { cn: '跳舞', en: 'dance' }, { cn: '走路', en: 'walk' },
  { cn: '晴天', en: 'sunny' }, { cn: '雨天', en: 'rainy' }, { cn: '阴天', en: 'cloudy' },
  { cn: '下雪', en: 'snowy' }, { cn: '刮风', en: 'windy' },
  { cn: '星期一', en: 'Monday' }, { cn: '星期二', en: 'Tuesday' },
  { cn: '星期三', en: 'Wednesday' }, { cn: '星期四', en: 'Thursday' },
  { cn: '星期五', en: 'Friday' }, { cn: '星期六', en: 'Saturday' },
  { cn: '星期天', en: 'Sunday' },
  { cn: '自行车', en: 'bicycle' }, { cn: '公共汽车', en: 'bus' }, { cn: '小汽车', en: 'car' },
  { cn: '飞机', en: 'plane' }, { cn: '轮船', en: 'ship' }, { cn: '火车', en: 'train' },
  { cn: '高兴的', en: 'happy' }, { cn: '伤心的', en: 'sad' }, { cn: '生气的', en: 'angry' },
  { cn: '累的', en: 'tired' },
  { cn: '一', en: 'one' }, { cn: '二', en: 'two' }, { cn: '三', en: 'three' },
  { cn: '四', en: 'four' }, { cn: '五', en: 'five' }, { cn: '六', en: 'six' },
  { cn: '七', en: 'seven' }, { cn: '八', en: 'eight' }, { cn: '九', en: 'nine' },
  { cn: '十', en: 'ten' }, { cn: '十一', en: 'eleven' }, { cn: '十二', en: 'twelve' }
]

// 三年级下册
const WORD_BANK_3D = [
  { cn: '梨', en: 'pear' }, { cn: '苹果', en: 'apple' }, { cn: '橙子', en: 'orange' },
  { cn: '香蕉', en: 'banana' }, { cn: '西瓜', en: 'watermelon' }, { cn: '草莓', en: 'strawberry' },
  { cn: '葡萄', en: 'grape' }, { cn: '桃子', en: 'peach' }, { cn: '芒果', en: 'mango' },
  { cn: '猕猴桃', en: 'kiwi' },
  { cn: '高的', en: 'tall' }, { cn: '矮的', en: 'short' }, { cn: '胖的', en: 'fat' },
  { cn: '瘦的', en: 'thin' }, { cn: '大的', en: 'big' }, { cn: '小的', en: 'small' },
  { cn: '长的', en: 'long' }, { cn: '新的', en: 'new' }, { cn: '旧的', en: 'old' },
  { cn: '猫', en: 'cat' }, { cn: '狗', en: 'dog' }, { cn: '鸟', en: 'bird' },
  { cn: '鱼', en: 'fish' }, { cn: '猴子', en: 'monkey' }, { cn: '熊猫', en: 'panda' },
  { cn: '书', en: 'book' }, { cn: '钢笔', en: 'pen' }, { cn: '铅笔', en: 'pencil' },
  { cn: '尺子', en: 'ruler' }, { cn: '书包', en: 'bag' },
  { cn: '十三', en: 'thirteen' }, { cn: '十四', en: 'fourteen' }, { cn: '十五', en: 'fifteen' },
  { cn: '红色', en: 'red' }, { cn: '蓝色', en: 'blue' }, { cn: '绿色', en: 'green' },
  { cn: '黄色', en: 'yellow' }, { cn: '白色', en: 'white' }, { cn: '黑色', en: 'black' }
]

// 四年级上册
const WORD_BANK_4U = [
  { cn: '我们的', en: 'our' }, { cn: '他们的', en: 'their' },
  { cn: '课程表', en: 'timetable' }, { cn: '科目', en: 'subject' },
  { cn: '语文', en: 'Chinese' }, { cn: '数学', en: 'maths' }, { cn: '英语', en: 'English' },
  { cn: '科学', en: 'science' }, { cn: '音乐', en: 'music' }, { cn: '美术', en: 'art' },
  { cn: '体育', en: 'PE' }, { cn: '最喜欢的', en: 'favourite' },
  { cn: '操场', en: 'playground' }, { cn: '图书馆', en: 'library' },
  { cn: '厕所', en: 'toilet' }, { cn: '办公室', en: 'office' }, { cn: '食堂', en: 'canteen' },
  { cn: '大厅', en: 'hall' }, { cn: '左边', en: 'left' }, { cn: '右边', en: 'right' },
  { cn: '在...旁边', en: 'beside' }, { cn: '在...中间', en: 'between' },
  { cn: '感受', en: 'feel' }, { cn: '渴的', en: 'thirsty' }, { cn: '饿的', en: 'hungry' },
  { cn: '生病的', en: 'ill' }, { cn: '发烧', en: 'fever' }, { cn: '咳嗽', en: 'cough' },
  { cn: '头痛', en: 'headache' }, { cn: '药', en: 'medicine' }, { cn: '医生', en: 'doctor' },
  { cn: '护士', en: 'nurse' }, { cn: '刷牙', en: 'brush teeth' }, { cn: '洗脸', en: 'wash face' },
  { cn: '梳头', en: 'comb hair' }, { cn: '做作业', en: 'do homework' },
  { cn: '看电视', en: 'watch TV' }, { cn: '帮助', en: 'help' }, { cn: '打扫', en: 'clean' },
  { cn: '烹调', en: 'cook' },
  { cn: '马铃薯', en: 'potato' }, { cn: '番茄', en: 'tomato' }, { cn: '胡萝卜', en: 'carrot' },
  { cn: '猪肉', en: 'meat' }, { cn: '鱼肉', en: 'fish' }, { cn: '甜点', en: 'dessert' },
  { cn: '果汁', en: 'juice' }, { cn: '刀', en: 'knife' }, { cn: '叉', en: 'fork' },
  { cn: '勺子', en: 'spoon' }, { cn: '盘子', en: 'plate' }
]

// 四年级下册
const WORD_BANK_4D = [
  { cn: '唱歌', en: 'sing' }, { cn: '跳舞', en: 'dance' }, { cn: '弹钢琴', en: 'play the piano' },
  { cn: '弹吉他', en: 'play the guitar' }, { cn: '打鼓', en: 'play the drum' },
  { cn: '画画', en: 'paint' }, { cn: '书法', en: 'calligraphy' },
  { cn: '象棋', en: 'chess' }, { cn: '魔术', en: 'magic' },
  { cn: '收集', en: 'collect' }, { cn: '邮票', en: 'stamp' },
  { cn: '花园', en: 'garden' }, { cn: '植物', en: 'plant' }, { cn: '种子', en: 'seed' },
  { cn: '土壤', en: 'soil' },
  { cn: '兔子', en: 'rabbit' }, { cn: '乌龟', en: 'tortoise' }, { cn: '仓鼠', en: 'hamster' },
  { cn: '鹦鹉', en: 'parrot' }, { cn: '金鱼', en: 'goldfish' }, { cn: '小鸟', en: 'bird' },
  { cn: '鹿', en: 'deer' }, { cn: '狐狸', en: 'fox' }, { cn: '狼', en: 'wolf' },
  { cn: '勇敢的', en: 'brave' }, { cn: '聪明的', en: 'clever' }, { cn: '懒惰的', en: 'lazy' },
  { cn: '友好的', en: 'friendly' }, { cn: '诚实的', en: 'honest' }, { cn: '有礼貌的', en: 'polite' },
  { cn: '日本', en: 'Japan' }, { cn: '法国', en: 'France' }, { cn: '澳大利亚', en: 'Australia' },
  { cn: '国家', en: 'country' }, { cn: '城市', en: 'city' }, { cn: '语言', en: 'language' },
  { cn: '观光', en: 'sightseeing' }, { cn: '旅游', en: 'travel' },
  { cn: '护照', en: 'passport' }, { cn: '行李箱', en: 'suitcase' }, { cn: '地图', en: 'map' },
  { cn: '山', en: 'mountain' }, { cn: '河流', en: 'river' }, { cn: '湖', en: 'lake' },
  { cn: '海', en: 'sea' }, { cn: '明天', en: 'tomorrow' }, { cn: '计划', en: 'plan' },
  { cn: '去钓鱼', en: 'go fishing' }, { cn: '去购物', en: 'go shopping' },
  { cn: '堆雪人', en: 'make a snowman' }
]

// 五年级上册
const WORD_BANK_5U = [
  { cn: '日常的', en: 'daily' }, { cn: '生活', en: 'life' },
  { cn: '起床', en: 'get up' }, { cn: '上学', en: 'go to school' },
  { cn: '上课', en: 'have class' }, { cn: '下课', en: 'finish class' },
  { cn: '做操', en: 'do exercises' }, { cn: '放学', en: 'leave school' },
  { cn: '洗衣服', en: 'wash clothes' }, { cn: '洗碗', en: 'wash dishes' },
  { cn: '整理房间', en: 'tidy the room' },
  { cn: '总是', en: 'always' }, { cn: '通常', en: 'usually' }, { cn: '经常', en: 'often' },
  { cn: '有时', en: 'sometimes' }, { cn: '从不', en: 'never' },
  { cn: '节日', en: 'festival' }, { cn: '春节', en: 'Spring Festival' },
  { cn: '圣诞节', en: 'Christmas' }, { cn: '中秋节', en: 'Mid-Autumn Festival' },
  { cn: '万圣节', en: 'Halloween' }, { cn: '感恩节', en: 'Thanksgiving' },
  { cn: '礼物', en: 'gift' }, { cn: '装饰', en: 'decoration' }, { cn: '灯笼', en: 'lantern' },
  { cn: '月饼', en: 'mooncake' }, { cn: '粽子', en: 'zongzi' },
  { cn: '沙漠', en: 'desert' }, { cn: '森林', en: 'forest' }, { cn: '草原', en: 'grassland' },
  { cn: '北极', en: 'the Arctic' }, { cn: '南极', en: 'the Antarctic' },
  { cn: '企鹅', en: 'penguin' }, { cn: '海豹', en: 'seal' }, { cn: '骆驼', en: 'camel' },
  { cn: '蛇', en: 'snake' }, { cn: '鹰', en: 'eagle' }, { cn: '蝙蝠', en: 'bat' },
  { cn: '北', en: 'north' }, { cn: '南', en: 'south' }, { cn: '东', en: 'east' },
  { cn: '西', en: 'west' }, { cn: '方向', en: 'direction' }, { cn: '地图', en: 'map' },
  { cn: '规则', en: 'rule' }, { cn: '安全的', en: 'safe' }, { cn: '危险的', en: 'dangerous' },
  { cn: '红灯', en: 'red light' }, { cn: '绿灯', en: 'green light' },
  { cn: '人行道', en: 'crosswalk' }, { cn: '停下', en: 'stop' }, { cn: '等待', en: 'wait' },
  { cn: '过马路', en: 'cross the road' }
]

// 五年级下册
const WORD_BANK_5D = [
  { cn: '健康的', en: 'healthy' }, { cn: '健康的食物', en: 'healthy food' },
  { cn: '蔬菜', en: 'vegetable' }, { cn: '水果', en: 'fruit' },
  { cn: '汉堡', en: 'hamburger' }, { cn: '披萨', en: 'pizza' }, { cn: '三明治', en: 'sandwich' },
  { cn: '可乐', en: 'cola' }, { cn: '糖果', en: 'candy' },
  { cn: '锻炼', en: 'exercise' }, { cn: '跑步', en: 'jog' }, { cn: '散步', en: 'take a walk' },
  { cn: '刷牙', en: 'brush teeth' }, { cn: '洗手', en: 'wash hands' },
  { cn: '感冒', en: 'cold' }, { cn: '发烧', en: 'fever' },
  { cn: '医院', en: 'hospital' }, { cn: '牙医', en: 'dentist' },
  { cn: '环境', en: 'environment' }, { cn: '污染', en: 'pollution' },
  { cn: '垃圾', en: 'rubbish' }, { cn: '回收', en: 'recycle' }, { cn: '保护', en: 'protect' },
  { cn: '地球', en: 'Earth' }, { cn: '大自然', en: 'nature' },
  { cn: '种树', en: 'plant trees' }, { cn: '节约用水', en: 'save water' },
  { cn: '经验', en: 'experience' }, { cn: '曾经', en: 'ever' }, { cn: '从来没有', en: 'never' },
  { cn: '去过', en: 'been to' }, { cn: '看过', en: 'seen' }, { cn: '做过', en: 'done' },
  { cn: '激动人心的', en: 'exciting' }, { cn: '有趣的', en: 'interesting' },
  { cn: '无聊的', en: 'boring' }, { cn: '外出就餐', en: 'eat out' },
  { cn: '参加', en: 'take part in' }, { cn: '比赛', en: 'competition' },
  { cn: '获胜', en: 'win' }, { cn: '奖品', en: 'prize' },
  { cn: '梦想', en: 'dream' }, { cn: '未来', en: 'future' }, { cn: '长大以后', en: 'grow up' },
  { cn: '科学家', en: 'scientist' }, { cn: '飞行员', en: 'pilot' }, { cn: '厨师', en: 'cook' },
  { cn: '消防员', en: 'firefighter' }, { cn: '警察', en: 'police officer' }
]

// 六年级上册
const WORD_BANK_6U = [
  { cn: '家庭', en: 'family' }, { cn: '亲戚', en: 'relative' },
  { cn: '表兄弟', en: 'cousin' }, { cn: '叔叔', en: 'uncle' }, { cn: '阿姨', en: 'aunt' },
  { cn: '邻居', en: 'neighbour' }, { cn: '社区', en: 'community' },
  { cn: '繁华的', en: 'busy' }, { cn: '安静的', en: 'quiet' }, { cn: '干净的', en: 'clean' },
  { cn: '方便的', en: 'convenient' },
  { cn: '博物馆', en: 'museum' }, { cn: '剧院', en: 'theatre' },
  { cn: '电影院', en: 'cinema' }, { cn: '体育馆', en: 'gym' },
  { cn: '游泳馆', en: 'swimming pool' }, { cn: '银行', en: 'bank' },
  { cn: '邮局', en: 'post office' }, { cn: '超市', en: 'supermarket' },
  { cn: '文化', en: 'culture' }, { cn: '传统', en: 'tradition' }, { cn: '习俗', en: 'custom' },
  { cn: '书法', en: 'calligraphy' }, { cn: '国画', en: 'Chinese painting' },
  { cn: '功夫', en: 'kung fu' }, { cn: '太极', en: 'tai chi' },
  { cn: '故事', en: 'story' }, { cn: '童话', en: 'fairy tale' }, { cn: '神话', en: 'myth' },
  { cn: '主角', en: 'hero' }, { cn: '公主', en: 'princess' }, { cn: '王子', en: 'prince' },
  { cn: '巨人', en: 'giant' }, { cn: '仙女', en: 'fairy' }, { cn: '魔法', en: 'magic' },
  { cn: '城堡', en: 'castle' }, { cn: '森林', en: 'forest' },
  { cn: '勇敢', en: 'bravery' }, { cn: '善良', en: 'kindness' }, { cn: '智慧', en: 'wisdom' },
  { cn: '伤害', en: 'hurt' }, { cn: '拯救', en: 'save' }, { cn: '战斗', en: 'fight' }
]

// 六年级下册
const WORD_BANK_6D = [
  { cn: '变化', en: 'change' }, { cn: '不同的', en: 'different' }, { cn: '相同的', en: 'same' },
  { cn: '以前', en: 'before' }, { cn: '以后', en: 'after' }, { cn: '现在', en: 'now' },
  { cn: '矮的', en: 'short' }, { cn: '胖的', en: 'fat' }, { cn: '瘦的', en: 'thin' },
  { cn: '强壮的', en: 'strong' },
  { cn: '小学', en: 'primary school' }, { cn: '中学', en: 'middle school' },
  { cn: '毕业', en: 'graduate' }, { cn: '告别', en: 'say goodbye' },
  { cn: '回忆', en: 'memory' }, { cn: '难忘的', en: 'unforgettable' },
  { cn: '梦想', en: 'dream' }, { cn: '希望', en: 'hope' }, { cn: '愿望', en: 'wish' },
  { cn: '成为', en: 'become' }, { cn: '实现', en: 'achieve' },
  { cn: '宇航员', en: 'astronaut' }, { cn: '工程师', en: 'engineer' },
  { cn: '老师', en: 'teacher' }, { cn: '医生', en: 'doctor' }, { cn: '作家', en: 'writer' },
  { cn: '奥运会', en: 'Olympic Games' }, { cn: '金牌', en: 'gold medal' },
  { cn: '世界各地', en: 'around the world' }, { cn: '不同的文化', en: 'different cultures' },
  { cn: '和平', en: 'peace' }, { cn: '友谊', en: 'friendship' }, { cn: '爱', en: 'love' },
  { cn: '重要的', en: 'important' }, { cn: '努力', en: 'effort' }, { cn: '继续', en: 'continue' },
  { cn: '失败', en: 'fail' }, { cn: '成功', en: 'succeed' }, { cn: '相信', en: 'believe' }
]

// 典范英语
const WORD_BANK_DIANFAN = [
  { cn: '推土机', en: 'bulldozer' },
  { cn: '拖拉机', en: 'tractor' },
  { cn: '过山车', en: 'roller-coaster' },
  { cn: '稻草人', en: 'scarecrow' },
  { cn: '城堡', en: 'castle' },
  { cn: '海盗', en: 'pirate' },
  { cn: '宝藏', en: 'treasure' },
  { cn: '地图', en: 'map' },
  { cn: '恐龙', en: 'dinosaur' },
  { cn: '怪兽', en: 'monster' },
  { cn: '火箭', en: 'rocket' },
  { cn: '宇宙飞船', en: 'spaceship' },
  { cn: '魔法钥匙', en: 'magic key' },
  { cn: '冒险', en: 'adventure' },
  { cn: '秋千', en: 'swing' },
  { cn: '滑梯', en: 'slide' },
  { cn: '沙坑', en: 'sandpit' },
  { cn: '水坑', en: 'puddle' },
  { cn: '泥巴', en: 'mud' },
  { cn: '雪人', en: 'snowman' }
]

// 词库映射表 — 通过 key 获取对应词库
const WORD_BANK_MAP = {
  'g1-up': WORD_BANK_1U,
  'g1-down': WORD_BANK_1D,
  'g2-up': WORD_BANK_2U,
  'g2-down': WORD_BANK_2D,
  'g3-up': WORD_BANK_3U,
  'g3-down': WORD_BANK_3D,
  'g4-up': WORD_BANK_4U,
  'g4-down': WORD_BANK_4D,
  'g5-up': WORD_BANK_5U,
  'g5-down': WORD_BANK_5D,
  'g6-up': WORD_BANK_6U,
  'g6-down': WORD_BANK_6D,
  'dianfan': WORD_BANK_DIANFAN
}

// 词库中文名称
const WORD_BANK_NAMES = {
  'g1-up': '📕 一年级上', 'g1-down': '📕 一年级下',
  'g2-up': '📕 二年级上', 'g2-down': '📕 二年级下',
  'g3-up': '📕 三年级上', 'g3-down': '📕 三年级下',
  'g4-up': '📕 四年级上', 'g4-down': '📕 四年级下',
  'g5-up': '📕 五年级上', 'g5-down': '📕 五年级下',
  'g6-up': '📕 六年级上', 'g6-down': '📕 六年级下',
  'dianfan': '📘 典范英语'
}

// 词库列表（给选择器用）
const BANK_LIST = [
  { id: 'g1-up', label: '📕 一上' }, { id: 'g1-down', label: '📕 一下' },
  { id: 'g2-up', label: '📕 二上' }, { id: 'g2-down', label: '📕 二下' },
  { id: 'g3-up', label: '📕 三上' }, { id: 'g3-down', label: '📕 三下' },
  { id: 'g4-up', label: '📕 四上' }, { id: 'g4-down', label: '📕 四下' },
  { id: 'g5-up', label: '📕 五上' }, { id: 'g5-down', label: '📕 五下' },
  { id: 'g6-up', label: '📕 六上' }, { id: 'g6-down', label: '📕 六下' },
  { id: 'dianfan', label: '📘 典范' }
]

module.exports = {
  WORD_BANK_MAP,
  WORD_BANK_NAMES,
  BANK_LIST,
  WORD_BANK_1U, WORD_BANK_1D,
  WORD_BANK_2U, WORD_BANK_2D,
  WORD_BANK_3U, WORD_BANK_3D,
  WORD_BANK_4U, WORD_BANK_4D,
  WORD_BANK_5U, WORD_BANK_5D,
  WORD_BANK_6U, WORD_BANK_6D,
  WORD_BANK_DIANFAN
}
