// 商城页
const { getData, setData } = require('../../utils/util')
const app = getApp()

// 商品数据（与 HTML 版一致）
const SHOP_ITEMS = [
  // 主题
  { id: 'theme-rainbow', type: 'theme', name: '彩虹主题', icon: '🌈', price: 100, rarity: 'common' },
  { id: 'theme-pink', type: 'theme', name: '粉色主题', icon: '💗', price: 100, rarity: 'common' },
  { id: 'theme-candy', type: 'theme', name: '糖果主题', icon: '🍬', price: 150, rarity: 'common' },
  { id: 'theme-ocean', type: 'theme', name: '海洋主题', icon: '🌊', price: 200, rarity: 'rare' },
  { id: 'theme-sunset', type: 'theme', name: '日落主题', icon: '🌅', price: 200, rarity: 'rare' },
  { id: 'theme-space', type: 'theme', name: '太空主题', icon: '🚀', price: 250, rarity: 'rare' },
  { id: 'theme-jungle', type: 'theme', name: '丛林主题', icon: '🌴', price: 250, rarity: 'rare' },
  { id: 'theme-night', type: 'theme', name: '星空主题', icon: '🌙', price: 300, rarity: 'epic' },
  { id: 'theme-fire', type: 'theme', name: '烈焰主题', icon: '🔥', price: 350, rarity: 'epic' },
  { id: 'theme-ice', type: 'theme', name: '冰雪主题', icon: '❄️', price: 350, rarity: 'epic' },
  { id: 'theme-cherry', type: 'theme', name: '樱花主题', icon: '🌸', price: 400, rarity: 'epic' },
  { id: 'theme-gold', type: 'theme', name: '金色主题', icon: '✨', price: 800, rarity: 'legendary' },
  // 宠物
  { id: 'pet-cat', type: 'pet', name: '小猫咪', icon: '🐱', price: 200, rarity: 'common' },
  { id: 'pet-dog', type: 'pet', name: '小狗狗', icon: '🐶', price: 200, rarity: 'common' },
  { id: 'pet-bunny', type: 'pet', name: '小兔子', icon: '🐰', price: 250, rarity: 'common' },
  { id: 'pet-fox', type: 'pet', name: '小狐狸', icon: '🦊', price: 300, rarity: 'rare' },
  { id: 'pet-panda', type: 'pet', name: '小熊猫', icon: '🐼', price: 350, rarity: 'rare' },
  { id: 'pet-owl', type: 'pet', name: '猫头鹰', icon: '🦉', price: 350, rarity: 'rare' },
  { id: 'pet-hamster', type: 'pet', name: '小仓鼠', icon: '🐹', price: 400, rarity: 'rare' },
  { id: 'pet-koala', type: 'pet', name: '小考拉', icon: '🐨', price: 450, rarity: 'epic' },
  { id: 'pet-penguin', type: 'pet', name: '小企鹅', icon: '🐧', price: 450, rarity: 'epic' },
  { id: 'pet-tiger', type: 'pet', name: '小老虎', icon: '🐯', price: 500, rarity: 'epic' },
  { id: 'pet-whale', type: 'pet', name: '小鲸鱼', icon: '🐋', price: 600, rarity: 'epic' },
  { id: 'pet-unicorn', type: 'pet', name: '独角兽', icon: '🦄', price: 1000, rarity: 'legendary' },
  // 称号
  { id: 'title-beginner', type: 'title', name: '🌱 英语新星', icon: '🌱', price: 300, rarity: 'common' },
  { id: 'title-star', type: 'title', name: '🌟 单词之星', icon: '🌟', price: 500, rarity: 'common' },
  { id: 'title-scholar', type: 'title', name: '📚 学习达人', icon: '📚', price: 600, rarity: 'rare' },
  { id: 'title-hardwork', type: 'title', name: '⭐ 勤奋小达人', icon: '⭐', price: 700, rarity: 'rare' },
  { id: 'title-master', type: 'title', name: '🏆 英语大师', icon: '🏆', price: 800, rarity: 'rare' },
  { id: 'title-champion', type: 'title', name: '🎯 闯关冠军', icon: '🎯', price: 1000, rarity: 'epic' },
  { id: 'title-king', type: 'title', name: '👑 单词国王', icon: '👑', price: 1500, rarity: 'epic' },
  { id: 'title-genius', type: 'title', name: '🧠 天才学霸', icon: '🧠', price: 2000, rarity: 'epic' },
  { id: 'title-explorer', type: 'title', name: '🧭 探险家', icon: '🧭', price: 2500, rarity: 'epic' },
  { id: 'title-legend', type: 'title', name: '💎 传奇学霸', icon: '💎', price: 5000, rarity: 'legendary' },
  // 特效
  { id: 'effect-sparkle', type: 'effect', name: '✨ 星光特效', icon: '✨', price: 150, rarity: 'common' },
  { id: 'effect-heart', type: 'effect', name: '💕 爱心特效', icon: '💕', price: 200, rarity: 'common' },
  { id: 'effect-bubble', type: 'effect', name: '🫧 泡泡飘动', icon: '🫧', price: 250, rarity: 'rare' },
  { id: 'effect-rainbow', type: 'effect', name: '🌈 彩虹轨迹', icon: '🌈', price: 300, rarity: 'rare' },
  { id: 'effect-starfall', type: 'effect', name: '🌠 流星雨', icon: '🌠', price: 350, rarity: 'rare' },
  { id: 'effect-snow', type: 'effect', name: '❄️ 雪花飘飘', icon: '❄️', price: 400, rarity: 'epic' },
  { id: 'effect-firework', type: 'effect', name: '🎆 烟花绽放', icon: '🎆', price: 450, rarity: 'epic' },
  { id: 'effect-lightning', type: 'effect', name: '⚡ 闪电特效', icon: '⚡', price: 500, rarity: 'epic' },
  { id: 'effect-music', type: 'effect', name: '🎵 音符飘动', icon: '🎵', price: 600, rarity: 'epic' }
]

const RARITY_MAP = { common: '普通', rare: '稀有', epic: '史诗', legendary: '传说' }

Page({
  data: {
    coins: 0,
    tabActive: 'theme',
    displayItems: [],
    ownedItems: [],
    equipped: {},
    msg: '',
    rarityMap: RARITY_MAP,
    username: ''
  },

  onShow() {
    const userInfo = app.globalData.userInfo
    if (!userInfo) {
      wx.switchTab({ url: '/pages/index/index' })
      return
    }
    this.data.username = userInfo.username
    this.loadData()
  },

  loadData() {
    const username = this.data.username
    const coins = getData(username, 'coins', 0)
    const ownedItems = getData(username, 'ownedItems', [])
    const equipped = getData(username, 'equipped', { theme: null, pet: null })

    this.setData({ coins, ownedItems, equipped })
    this.renderItems()
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ tabActive: tab, msg: '' })
    this.renderItems()
  },

  renderItems() {
    const tab = this.data.tabActive
    const items = SHOP_ITEMS.filter(item => item.type === tab)
    const owned = this.data.ownedItems
    const equipped = this.data.equipped

    const displayItems = items.map(item => ({
      ...item,
      owned: owned.includes(item.id),
      equipped: (item.type === 'theme' && equipped.theme === item.id) ||
                (item.type === 'pet' && equipped.pet === item.id)
    }))

    this.setData({ displayItems })
  },

  onItemTap(e) {
    const id = e.currentTarget.dataset.id
    const item = SHOP_ITEMS.find(i => i.id === id)
    if (!item) return

    const owned = this.data.ownedItems
    const coins = this.data.coins

    if (owned.includes(id)) {
      // 已拥有 → 装备
      if (item.type === 'theme') {
        const equipped = { ...this.data.equipped, theme: id }
        setData(this.data.username, 'equipped', equipped)
        this.setData({ equipped })
      } else if (item.type === 'pet') {
        const equipped = { ...this.data.equipped, pet: id }
        setData(this.data.username, 'equipped', equipped)
        this.setData({ equipped })
      }
      this.renderItems()
      this.setData({ msg: '✅ 已装备！' })
      return
    }

    // 未拥有 → 购买
    if (coins < item.price) {
      this.setData({ msg: '❌ 金币不够！去玩游戏赚金币吧 🎮' })
      return
    }

    const newCoins = coins - item.price
    const newOwned = [...owned, id]
    setData(this.data.username, 'coins', newCoins)
    setData(this.data.username, 'ownedItems', newOwned)

    // 自动装备
    let equipped = { ...this.data.equipped }
    if (item.type === 'theme') equipped.theme = id
    else if (item.type === 'pet') equipped.pet = id
    setData(this.data.username, 'equipped', equipped)

    this.setData({
      coins: newCoins,
      ownedItems: newOwned,
      equipped,
      msg: '🎉 购买成功！'
    })
    this.renderItems()
  }
})
