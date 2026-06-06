// 错题本页
const { getData, setData } = require('../../utils/util')
const app = getApp()

Page({
  data: {
    totalWords: 0,
    filterMastered: false,
    words: [],
    allWords: []
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const userInfo = app.globalData.userInfo
    if (!userInfo) return

    const username = userInfo.username
    const mistakePool = getData(username, 'mistakePool', [])
    const correctCounts = getData(username, 'correctCounts', {})

    // 从错题池和答题记录构建错题本
    const words = mistakePool.map(item => {
      const en = item.en
      // 简单判断：答对2次以上视为已掌握
      const count = correctCounts[en] || 0
      // 在服务器端有 error_count，本地简化
      return {
        cn: item.cn,
        en: item.en,
        errorCount: 1,
        mastered: count >= 2
      }
    })

    this.setData({
      allWords: words,
      totalWords: words.length
    })
    this.applyFilter()
  },

  setFilter(e) {
    const val = e.currentTarget.dataset.mastered
    const mastered = val === '' ? null : val === 'true'
    this.setData({ filterMastered: mastered })
    this.applyFilter()
  },

  applyFilter() {
    const { allWords, filterMastered } = this.data
    let filtered = allWords
    if (filterMastered !== null) {
      filtered = allWords.filter(w => w.mastered === filterMastered)
    }
    this.setData({ words: filtered })
  },

  toggleMastered(e) {
    const index = e.currentTarget.dataset.index
    const word = this.data.words[index]
    if (!word) return

    word.mastered = !word.mastered
    const newWords = [...this.data.words]
    newWords[index] = word
    this.setData({ words: newWords })

    // 更新到 allWords
    const allIdx = this.data.allWords.findIndex(w => w.en === word.en)
    if (allIdx >= 0) {
      const newAll = [...this.data.allWords]
      newAll[allIdx] = word
      this.setData({ allWords: newAll })
    }

    // 如果标记掌握，增加 correctCount 使其不再出现在未掌握列表
    if (word.mastered) {
      const username = app.globalData.currentUser
      const counts = getData(username, 'correctCounts', {})
      counts[word.en] = (counts[word.en] || 0) + 2  // 快速标记掌握
      setData(username, 'correctCounts', counts)
    }

    wx.showToast({ title: word.mastered ? '✅ 标记已掌握' : '↩️ 取消掌握', icon: 'none' })
  }
})
