// 历史成绩页
const { getData } = require('../../utils/util')
const app = getApp()

const MODE_TAGS = {
  adventure: '🏰 闯关模式',
  timed: '⏱️ 限时挑战',
  flash: '⚡ 闪电配对',
  review: '🔄 错题巩固',
  listen: '🎧 听力默写'
}

Page({
  data: {
    totalSessions: 0,
    totalAnswers: 0,
    accuracy: 0,
    todayGames: 0,
    filterMode: '',
    sessions: [],
    modeTags: MODE_TAGS
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const userInfo = app.globalData.userInfo
    if (!userInfo) return

    const username = userInfo.username
    const allSessions = getData(username, 'sessions', [])

    // 整体统计
    this.setData({
      totalSessions: allSessions.length,
      totalAnswers: allSessions.reduce((s, sess) => s + (sess.total || 0), 0),
      accuracy: this.calcAccuracy(allSessions),
      todayGames: this.countToday(allSessions)
    })

    this.applyFilter()
  },

  calcAccuracy(sessions) {
    let correct = 0, total = 0
    sessions.forEach(s => { correct += s.score || 0; total += s.total || 0 })
    return total > 0 ? Math.round(correct / total * 100) : 0
  },

  countToday(sessions) {
    const today = new Date().toISOString().slice(0, 10)
    return sessions.filter(s => (s.playedAt || '').slice(0, 10) === today).length
  },

  setFilter(e) {
    const mode = e.currentTarget.dataset.mode
    this.setData({ filterMode: mode })
    this.applyFilter()
  },

  applyFilter() {
    const userInfo = app.globalData.userInfo
    if (!userInfo) return

    const allSessions = getData(userInfo.username, 'sessions', [])
    const filtered = this.data.filterMode
      ? allSessions.filter(s => s.mode === this.data.filterMode)
      : allSessions

    this.setData({ sessions: filtered.slice(0, 100) })
  },

  toggleDetail(e) {
    // 暂不实现详细展开（可扩展）
  }
})
