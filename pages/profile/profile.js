// 个人中心页
const { getData, setData } = require('../../utils/util')
const api = require('../../utils/api')
const app = getApp()

// 从 shop.js 获取商品列表的简化方式
const ALL_ITEMS = [
  { id: 'theme-rainbow', name: '彩虹主题', icon: '🌈', type: 'theme' },
  { id: 'theme-pink', name: '粉色主题', icon: '💗', type: 'theme' },
  { id: 'theme-candy', name: '糖果主题', icon: '🍬', type: 'theme' },
  { id: 'theme-ocean', name: '海洋主题', icon: '🌊', type: 'theme' },
  { id: 'theme-sunset', name: '日落主题', icon: '🌅', type: 'theme' },
  { id: 'theme-space', name: '太空主题', icon: '🚀', type: 'theme' },
  { id: 'theme-jungle', name: '丛林主题', icon: '🌴', type: 'theme' },
  { id: 'theme-night', name: '星空主题', icon: '🌙', type: 'theme' },
  { id: 'theme-fire', name: '烈焰主题', icon: '🔥', type: 'theme' },
  { id: 'theme-ice', name: '冰雪主题', icon: '❄️', type: 'theme' },
  { id: 'theme-cherry', name: '樱花主题', icon: '🌸', type: 'theme' },
  { id: 'theme-gold', name: '金色主题', icon: '✨', type: 'theme' },
  { id: 'pet-cat', name: '小猫咪', icon: '🐱', type: 'pet' },
  { id: 'pet-dog', name: '小狗狗', icon: '🐶', type: 'pet' },
  { id: 'pet-bunny', name: '小兔子', icon: '🐰', type: 'pet' },
  { id: 'pet-fox', name: '小狐狸', icon: '🦊', type: 'pet' },
  { id: 'pet-panda', name: '小熊猫', icon: '🐼', type: 'pet' },
  { id: 'pet-owl', name: '猫头鹰', icon: '🦉', type: 'pet' },
  { id: 'pet-hamster', name: '小仓鼠', icon: '🐹', type: 'pet' },
  { id: 'pet-koala', name: '小考拉', icon: '🐨', type: 'pet' },
  { id: 'pet-penguin', name: '小企鹅', icon: '🐧', type: 'pet' },
  { id: 'pet-tiger', name: '小老虎', icon: '🐯', type: 'pet' },
  { id: 'pet-whale', name: '小鲸鱼', icon: '🐋', type: 'pet' },
  { id: 'pet-unicorn', name: '独角兽', icon: '🦄', type: 'pet' }
]

Page({
  data: {
    username: '未登录',
    coins: 0,
    serverUrl: 'http://localhost:8000',
    stats: { totalGames: 0, totalCorrect: 0, accuracy: 0, highScore: 0 },
    equipped: { theme: null, pet: null, themeName: '', petName: '' }
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const userInfo = app.globalData.userInfo
    if (!userInfo) {
      this.setData({ username: '未登录', coins: 0 })
      return
    }

    const username = userInfo.username
    const coins = getData(username, 'coins', 0)
    const sessions = getData(username, 'sessions', [])
    const equipped = getData(username, 'equipped', { theme: null, pet: null })

    // 统计
    const totalGames = sessions.length
    let totalCorrect = 0, totalTotal = 0, highScore = 0
    sessions.forEach(s => {
      totalCorrect += s.score || 0
      totalTotal += s.total || 0
      if (s.score > highScore) highScore = s.score
    })
    const accuracy = totalTotal > 0 ? Math.round(totalCorrect / totalTotal * 100) : 0

    // 装备名
    const findItem = (id) => {
      const item = ALL_ITEMS.find(i => i.id === id)
      return item ? (item.icon + ' ' + item.name) : (id || '无')
    }

    this.setData({
      username,
      coins,
      serverUrl: app.globalData.serverUrl,
      stats: { totalGames, totalCorrect, accuracy, highScore },
      equipped: {
        ...equipped,
        themeName: findItem(equipped.theme),
        petName: findItem(equipped.pet)
      }
    })
  },

  onSwitchUser() {
    wx.showModal({
      title: '切换用户',
      content: '确定要切换用户吗？当前数据会保留。',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userInfo')
          app.globalData.userInfo = null
          app.globalData.currentUser = null
          wx.switchTab({ url: '/pages/index/index' })
        }
      }
    })
  },

  onServerUrlInput(e) {
    this.setData({ serverUrl: e.detail.value })
  },

  onSaveServerUrl() {
    app.globalData.serverUrl = this.data.serverUrl
    wx.setStorageSync('serverUrl', this.data.serverUrl)
    wx.showToast({ title: '✅ 已保存', icon: 'success' })
  }
})
