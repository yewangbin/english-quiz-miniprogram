// 结算页
Page({
  data: {
    score: 0,
    total: 0,
    earnedCoins: 0,
    accuracy: 0,
    msg: '',
    title: '闯关完成！',
    errors: [],
    showErrors: false
  },

  onLoad(options) {
    const score = parseInt(options.score || '0')
    const total = parseInt(options.total || '0')
    const coins = parseInt(options.coins || '0')
    const msg = decodeURIComponent(options.msg || '继续加油！')
    const accuracy = total > 0 ? Math.round(score / total * 100) : 0
    let title = ''
    if (accuracy >= 90) title = '🌟 太棒了！'
    else if (accuracy >= 70) title = '👍 表现不错！'
    else if (accuracy >= 50) title = '💪 继续加油！'
    else title = '📚 多多练习！'

    let errors = []
    try {
      if (options.errors) errors = JSON.parse(decodeURIComponent(options.errors))
    } catch (e) {}

    this.setData({
      score, total, earnedCoins: coins, accuracy, msg, title, errors
    })
  },

  onReplay() {
    wx.navigateBack()
  },

  onHome() {
    wx.switchTab({ url: '/pages/index/index' })
  },

  toggleErrors() {
    this.setData({ showErrors: !this.data.showErrors })
  },

  // ─── 分享 ──────────────────────────────────────

  onShareAppMessage() {
    const { score, total, accuracy } = this.data
    return {
      title: `🏆 我答对了 ${score}/${total} 题（${accuracy}%）！来挑战吧！`,
      path: '/pages/index/index'
    }
  }
})
