// 首页 — 词库选择 + 模式选择
const { WORD_BANK_MAP, BANK_LIST } = require('../../utils/word-banks')
const { MODE_LIST, MODE_CONFIG, shuffle, pickRandom, getData, setData } = require('../../utils/util')
const api = require('../../utils/api')

const app = getApp()

Page({
  data: {
    username: '',
    coins: 0,
    bankList: BANK_LIST,
    bankActive: 'g3-down',
    modeList: MODE_LIST,
    showLogin: false,
    loginName: '',
    loginError: '',
    stats: {
      totalGames: 0,
      totalScore: 0,
      avgScore: '-',
      highScore: '-'
    }
  },

  onLoad() {
    this.loadUserData()
  },

  onShow() {
    this.loadUserData()
    this.loadStats()
  },

  loadUserData() {
    const userInfo = app.globalData.userInfo
    if (userInfo) {
      const username = userInfo.username
      const coins = getData(username, 'coins', 0)
      this.setData({ username, coins, showLogin: false })
    } else {
      this.setData({ showLogin: true })
    }
  },

  loadStats() {
    const userInfo = app.globalData.userInfo
    if (!userInfo) return
    const username = userInfo.username
    // 从本地缓存加载统计
    const sessions = getData(username, 'sessions', [])
    if (sessions.length > 0) {
      const totalGames = sessions.length
      const totalScore = sessions.reduce((s, sess) => s + sess.score, 0)
      const highScore = Math.max(...sessions.map(s => s.score))
      const avgScore = Math.round(totalScore / totalGames)
      this.setData({
        stats: { totalGames, totalScore, avgScore, highScore }
      })
    }
  },

  onSelectBank(e) {
    const id = e.currentTarget.dataset.id
    this.setData({ bankActive: id })
    app.globalData.currentBank = id
    setData(this.data.username, 'bank', id)
  },

  onStartGame(e) {
    const mode = e.currentTarget.dataset.mode
    if (!app.globalData.userInfo) {
      this.setData({ showLogin: true })
      return
    }
    wx.navigateTo({
      url: `/pages/quiz/quiz?mode=${mode}&bank=${this.data.bankActive}`
    })
  },

  onSwitchUser() {
    this.setData({ showLogin: true, loginName: '', loginError: '' })
  },

  onLoginInput(e) {
    this.setData({ loginName: e.detail.value })
  },

  onDoLogin() {
    const name = this.data.loginName.trim()
    if (!name) {
      this.setData({ loginError: '请输入昵称' })
      return
    }
    if (name.length > 12) {
      this.setData({ loginError: '昵称不能超过12个字符' })
      return
    }

    const userInfo = { username: name }
    app.globalData.userInfo = userInfo
    app.globalData.currentUser = name
    wx.setStorageSync('userInfo', userInfo)

    // 尝试同步到服务器（失败也无所谓，本地优先）
    api.createUser(name).catch(() => {})

    this.setData({
      showLogin: false,
      username: name,
      loginError: ''
    })
    this.loadStats()
  },

  // ─── 分享 ──────────────────────────────────────

  onShareAppMessage() {
    return {
      title: '🌟 英语闯关游戏\n和小伙伴一起学单词吧！',
      path: '/pages/index/index'
    }
  },

  onShareTimeline() {
    return {
      title: '🌟 英语闯关游戏 - 沪教版单词大冒险'
    }
  }
})
