// 答题页 — 游戏核心逻辑
const { WORD_BANK_MAP, BANK_LIST } = require('../../utils/word-banks')
const { MODE_CONFIG, shuffle, pickRandom, getData, setData } = require('../../utils/util')
const api = require('../../utils/api')

const app = getApp()

Page({
  data: {
    mode: '',
    modeTag: '',
    score: 0,
    qIndex: 0,
    total: 20,
    progressText: '第 1 / 20 题',
    progressPercent: 0,
    showTimer: false,
    timeLeft: 60,
    timerUrgent: false,
    questionWord: '',
    questionType: 'choice',
    typeBadgeText: '🔘 选择题',
    hintText: '👇 选出对应的英文单词',
    showOptions: true,
    showSpell: false,
    showListen: false,
    options: [],
    // 拼写状态
    spellValue: '',
    spellStatus: '',
    spellDisabled: false,
    spellFocus: false,
    // 听力状态
    listenValue: '',
    listenStatus: '',
    listenDisabled: false,
    listenFocus: false,
    speakerClass: '',
    // 反馈
    feedbackText: '',
    feedbackClass: ''
  },

  dataCache: {
    questions: [],
    answers: [],
    errors: [],
    username: '',
    bank: '',
    timerId: null,
    answered: false
  },

  onLoad(options) {
    const mode = options.mode || 'adventure'
    const bank = options.bank || 'g3-down'
    const config = MODE_CONFIG[mode]
    this.dataCache.mode = mode
    this.dataCache.bank = bank
    this.dataCache.username = app.globalData.currentUser || ''

    this.setData({
      mode,
      modeTag: config.tag,
      total: mode === 'timed' ? 999 : config.total,
      showTimer: mode === 'timed'
    })

    this.generateQuestions(mode, bank)
    if (this.dataCache.questions.length > 0) {
      this.renderQuestion()
    } else {
      wx.showToast({ title: '词库为空', icon: 'none' })
    }
  },

  onUnload() {
    this.clearTimer()
  },

  clearTimer() {
    if (this.dataCache.timerId) {
      clearInterval(this.dataCache.timerId)
      this.dataCache.timerId = null
    }
  },

  // ─── 生成题目 ────────────────────────────────────

  generateQuestions(mode, bankId) {
    const bank = WORD_BANK_MAP[bankId] || WORD_BANK_MAP['g3-down']
    const total = MODE_CONFIG[mode].total

    if (mode === 'review') {
      const mistakePool = this.getMistakePool()
      if (mistakePool.length === 0) {
        // 没有错题
        this.dataCache.questions = []
        return
      }
      const picked = pickRandom(mistakePool, Math.min(total, mistakePool.length))
      this.dataCache.questions = picked.map((item, idx) => ({
        cn: item.cn,
        correct: item.en,
        type: idx < picked.length / 2 ? 'choice' : 'spell',
        options: []
      }))
      shuffle(this.dataCache.questions)
      return
    }

    // 过滤已掌握的词（答对2次以上略过）
    const correctCounts = this.getCorrectCounts()
    const filtered = bank.filter(item => {
      const count = correctCounts[item.en] || 0
      return count < 2
    })
    const pool = filtered.length >= 10 ? filtered : bank
    const selected = pickRandom(pool, Math.min(total, pool.length))

    this.dataCache.questions = selected.map((item, idx) => {
      let type
      if (mode === 'flash') type = 'flash'
      else if (mode === 'listen') type = 'listen'
      else type = idx < selected.length / 2 ? 'choice' : 'spell'

      const q = { cn: item.cn, correct: item.en, type, options: [] }
      // 生成选项
      if (type === 'choice' || type === 'flash') {
        const targetField = type === 'flash' ? 'cn' : 'en'
        const poolField = type === 'flash' ? 'cn' : 'en'
        const distractors = bank
          .filter(w => w[poolField] !== item[targetField])
          .map(w => w[poolField])
        shuffle(distractors)
        q.options = [item[targetField], ...distractors.slice(0, 3)]
        shuffle(q.options)
      }
      return q
    })
    shuffle(this.dataCache.questions)
  },

  // ─── 渲染题目 ────────────────────────────────────

  renderQuestion() {
    const q = this.dataCache.questions[this.dataCache.qIndex]
    if (!q) {
      this.endGame()
      return
    }

    const qIndex = this.dataCache.qIndex
    const total = this.data.total
    const isTimed = this.data.mode === 'timed'

    // 限时模式：启动计时器
    if (isTimed && !this.dataCache.timerId) {
      this.startTimer()
    }

    let typeBadge, hint
    if (q.type === 'flash') {
      typeBadge = '⚡ 反向配对'
      hint = '👇 选出对应的中文意思'
    } else if (q.type === 'listen') {
      typeBadge = '🎧 听力默写'
      hint = '🔊 点击喇叭听发音'
    } else if (q.type === 'spell') {
      typeBadge = '✏️ 默写题'
      hint = '✍️ 输入对应的英文单词'
    } else {
      typeBadge = '🔘 选择题'
      hint = '👇 选出对应的英文单词'
    }

    this.setData({
      questionWord: q.type === 'flash' ? q.correct : q.cn,
      questionType: q.type,
      typeBadgeText: typeBadge,
      hintText: hint,
      progressText: isTimed
        ? `已答 ${this.data.score} 题`
        : `第 ${qIndex + 1} / ${total} 题`,
      progressPercent: isTimed ? 0 : (qIndex / total * 100),
      showOptions: q.type === 'choice' || q.type === 'flash',
      showSpell: q.type === 'spell',
      showListen: q.type === 'listen',
      options: q.options.map(v => ({ value: v, status: '' })),
      // 重置拼写
      spellValue: '',
      spellStatus: '',
      spellDisabled: false,
      spellFocus: q.type === 'spell',
      // 重置听力
      listenValue: '',
      listenStatus: '',
      listenDisabled: false,
      listenFocus: false,
      speakerClass: '',
      // 反馈
      feedbackText: '',
      feedbackClass: ''
    })

    this.dataCache.answered = false

    // 听力模式自动播放
    if (q.type === 'listen') {
      setTimeout(() => this.speakWord(q.correct), 300)
    }
  },

  // ─── 选择题 ──────────────────────────────────────

  onOptionTap(e) {
    if (this.dataCache.answered) return
    this.dataCache.answered = true

    const q = this.dataCache.questions[this.dataCache.qIndex]
    const chosen = e.currentTarget.dataset.value
    const isCorrect = (q.type === 'flash' && chosen === q.cn) || chosen === q.correct

    // 标记所有按钮状态
    const options = this.data.options.map(opt => {
      if (opt.value === chosen) {
        return { ...opt, status: isCorrect ? 'correct' : 'wrong' }
      }
      if (!isCorrect) {
        const target = q.type === 'flash' ? q.cn : q.correct
        if (opt.value === target) return { ...opt, status: 'reveal' }
      }
      return { ...opt, status: 'disabled' }
    })

    this.setData({ options })

    if (isCorrect) {
      this.setData({
        score: this.data.score + 1,
        feedbackText: '✅ 答对啦！🎉',
        feedbackClass: 'correct'
      })
      this.addCorrectCount(q.correct)
      this.dataCache.answers.push({
        question_index: this.dataCache.qIndex,
        question_text: q.cn,
        correct_answer: q.correct,
        user_answer: chosen,
        is_correct: true,
        question_type: q.type
      })
    } else {
      this.setData({
        feedbackText: '❌ 答错了...',
        feedbackClass: 'wrong'
      })
      this.dataCache.errors.push({ cn: q.cn, en: q.correct })
      this.addMistakeToPool(q.cn, q.correct)
      this.dataCache.answers.push({
        question_index: this.dataCache.qIndex,
        question_text: q.cn,
        correct_answer: q.correct,
        user_answer: chosen,
        is_correct: false,
        question_type: q.type
      })
    }

    setTimeout(() => this.autoAdvance(), 800)
  },

  // ─── 拼写题 ──────────────────────────────────────

  onSpellInput(e) {
    this.setData({ spellValue: e.detail.value })
  },

  onSpellSubmit() {
    if (this.dataCache.answered) return
    const val = this.data.spellValue.trim()
    if (!val) return
    this.dataCache.answered = true

    const q = this.dataCache.questions[this.dataCache.qIndex]
    const isCorrect = val.toLowerCase() === q.correct.toLowerCase()

    this.setData({
      spellDisabled: true,
      spellStatus: isCorrect ? 'correct' : 'wrong'
    })

    if (isCorrect) {
      this.setData({
        score: this.data.score + 1,
        feedbackText: '✅ 拼写正确！🎉',
        feedbackClass: 'correct'
      })
      this.addCorrectCount(q.correct)
    } else {
      this.setData({
        feedbackText: '❌ 正确答案：' + q.correct,
        feedbackClass: 'show-answer'
      })
      this.dataCache.errors.push({ cn: q.cn, en: q.correct })
      this.addMistakeToPool(q.cn, q.correct)
    }

    this.dataCache.answers.push({
      question_index: this.dataCache.qIndex,
      question_text: q.cn,
      correct_answer: q.correct,
      user_answer: val,
      is_correct: isCorrect,
      question_type: 'spell'
    })

    setTimeout(() => this.autoAdvance(), 1200)
  },

  // ─── 听力题 ──────────────────────────────────────

  onListenInput(e) {
    this.setData({ listenValue: e.detail.value })
  },

  onListenSubmit() {
    if (this.dataCache.answered) return
    const val = this.data.listenValue.trim()
    if (!val) return
    this.dataCache.answered = true

    const q = this.dataCache.questions[this.dataCache.qIndex]
    const isCorrect = val.toLowerCase() === q.correct.toLowerCase()

    this.setData({
      listenDisabled: true,
      listenStatus: isCorrect ? 'correct' : 'wrong'
    })

    if (isCorrect) {
      this.setData({
        score: this.data.score + 1,
        feedbackText: '✅ 听写正确！🎉',
        feedbackClass: 'correct'
      })
      this.addCorrectCount(q.correct)
    } else {
      this.speakWord(q.correct)
      this.setData({
        feedbackText: '❌ 正确答案：' + q.correct + ' 🔊 再听一遍',
        feedbackClass: 'show-answer'
      })
      this.dataCache.errors.push({ cn: q.cn, en: q.correct })
      this.addMistakeToPool(q.cn, q.correct)
    }

    this.dataCache.answers.push({
      question_index: this.dataCache.qIndex,
      question_text: q.cn,
      correct_answer: q.correct,
      user_answer: val,
      is_correct: isCorrect,
      question_type: 'listen'
    })

    setTimeout(() => this.autoAdvance(), 1800)
  },

  onSpeak() {
    const q = this.dataCache.questions[this.dataCache.qIndex]
    if (q) this.speakWord(q.correct)
  },

  speakWord(word) {
    this.setData({ speakerClass: 'speaking' })
    // 小程序 TTS: 用微信语音合成
    wx.playVoice({
      // 实际项目中应使用 TTS 接口
      // 这里简化为本地发音提示
      success: () => {
        setTimeout(() => this.setData({ speakerClass: '' }), 800)
      }
    })
    // 由于缺乏 TTS，用弹窗提示发音（开发阶段）
    wx.showToast({ title: '🔊 ' + word, icon: 'none', duration: 1000 })
    setTimeout(() => this.setData({ speakerClass: '' }), 1000)
  },

  // ─── 自动跳转 ────────────────────────────────────

  autoAdvance() {
    this.dataCache.qIndex++
    const total = this.data.total

    if (this.data.mode === 'timed') {
      if (this.data.timeLeft <= 0) {
        this.endGame()
      } else {
        this.renderQuestion()
      }
    } else {
      if (this.dataCache.qIndex >= this.dataCache.questions.length ||
          this.dataCache.qIndex >= total) {
        this.endGame()
      } else {
        this.renderQuestion()
      }
    }
  },

  // ─── 计时器 ──────────────────────────────────────

  startTimer() {
    this.dataCache.timerId = setInterval(() => {
      let t = this.data.timeLeft - 1
      this.setData({
        timeLeft: t,
        timerUrgent: t <= 10
      })
      if (t <= 0) this.endGame()
    }, 1000)
  },

  // ─── 结算 ────────────────────────────────────────

  endGame() {
    this.clearTimer()

    const score = this.data.score
    const mode = this.data.mode
    const config = MODE_CONFIG[mode]
    const total = mode === 'timed' ? score : this.data.total
    const pct = total > 0 ? score / total : 0

    let msg
    if (pct >= 0.9) msg = '🌟 太厉害了！你是英语小达人！'
    else if (pct >= 0.7) msg = '👍 很棒！再接再厉！'
    else if (pct >= 0.5) msg = '💪 还不错，多练练会更好！'
    else msg = '📚 加油！多看看错题本吧！'

    // 计算金币
    const baseCoin = score * 10
    let bonusCoin = 0
    if (mode === 'adventure') bonusCoin = 30
    else if (mode === 'flash') bonusCoin = 20
    else if (mode === 'review') bonusCoin = 30
    else if (mode === 'timed') bonusCoin = score * 5
    else if (mode === 'listen') bonusCoin = 30
    const totalCoin = baseCoin + bonusCoin

    // 保存本地数据
    const username = this.dataCache.username
    const oldCoins = getData(username, 'coins', 0)
    setData(username, 'coins', oldCoins + totalCoin)

    // 保存会话记录
    const sessions = getData(username, 'sessions', [])
    sessions.unshift({
      mode,
      bank: this.dataCache.bank,
      score,
      total,
      coinsEarned: totalCoin,
      playedAt: new Date().toISOString()
    })
    setData(username, 'sessions', sessions.slice(0, 200))

    // 尝试同步到服务器
    if (this.dataCache.answers.length > 0) {
      api.createSession({
        username,
        mode,
        word_bank: this.dataCache.bank,
        score,
        total,
        coins_earned: totalCoin,
        answers: this.dataCache.answers
      }).catch(() => {})
    }

    // 跳转到结算页
    wx.redirectTo({
      url: `/pages/result/result?score=${score}&total=${total}&coins=${totalCoin}&msg=${encodeURIComponent(msg)}&mode=${mode}&errors=${encodeURIComponent(JSON.stringify(this.dataCache.errors))}`
    })
  },

  onBack() {
    this.clearTimer()
    wx.navigateBack()
  },

  // ─── 本地数据操作 ────────────────────────────────

  getCorrectCounts() {
    const username = this.dataCache.username
    return getData(username, 'correctCounts', {})
  },

  addCorrectCount(en) {
    const username = this.dataCache.username
    const counts = this.getCorrectCounts()
    counts[en] = (counts[en] || 0) + 1
    setData(username, 'correctCounts', counts)
  },

  getMistakePool() {
    const username = this.dataCache.username
    return getData(username, 'mistakePool', [])
  },

  addMistakeToPool(cn, en) {
    const username = this.dataCache.username
    const pool = this.getMistakePool()
    if (!pool.find(item => item.en === en)) {
      pool.push({ cn, en })
      setData(username, 'mistakePool', pool)
    }
  }
})
