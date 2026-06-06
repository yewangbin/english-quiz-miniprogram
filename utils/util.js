/**
 * 工具函数
 * 从原 HTML 版 JS 逻辑迁移
 */

/** 洗牌算法 (Fisher-Yates) */
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/** 从数组中随机取 n 个元素 */
function pickRandom(arr, n) {
  const copy = [...arr]
  shuffle(copy)
  return copy.slice(0, n)
}

/** 模式配置 */
const MODE_CONFIG = {
  adventure: { total: 20, tag: '🏰 闯关模式', desc: '20 题闯关 · 选择+默写' },
  timed: { total: 999, tag: '⏱️ 限时挑战', desc: '60 秒极速答题' },
  flash: { total: 10, tag: '⚡ 闪电配对', desc: '看英文选中文 · 10 题' },
  review: { total: 10, tag: '🔄 错题巩固', desc: '专练错题 · 答对双倍金币' },
  listen: { total: 10, tag: '🎧 听力默写', desc: '听发音写单词 · 10 题' }
}

const MODE_LIST = [
  { id: 'adventure', icon: '🏰', name: '闯关模式', desc: '20 题闯关 · 选择+默写', color: 'adventure' },
  { id: 'timed', icon: '⏱️', name: '限时挑战', desc: '60 秒极速答题', color: 'timed' },
  { id: 'flash', icon: '⚡', name: '闪电配对', desc: '看英文选中文 · 10 题', color: 'flash' },
  { id: 'review', icon: '🔄', name: '错题巩固', desc: '专练错题 · 答对双倍金币', color: 'review' },
  { id: 'listen', icon: '🎧', name: '听力默写', desc: '听发音写单词 · 10 题', color: 'listen' }
]

/** 生成选择题的干扰选项 */
function generateOptions(correct, bank, type) {
  const pool = type === 'flash'
    ? bank.map(w => w.cn)
    : bank.map(w => w.en)
  const filtered = pool.filter(w => w !== (type === 'flash' ? correct.cn : correct.en))
  shuffle(filtered)
  const distractors = filtered.slice(0, 3)
  const options = type === 'flash'
    ? [correct.cn, ...distractors]
    : [correct.en, ...distractors]
  return shuffle(options)
}

/**
 * localStorage 封装（小程序用 wx.setStorageSync）
 * 每个用户的数据用 username 做 key 前缀
 */
function getStorageKey(username, key) {
  return `engGame_${username}_${key}`
}

function getData(username, key, defaultValue = null) {
  try {
    const fullKey = getStorageKey(username, key)
    const val = wx.getStorageSync(fullKey)
    return val !== '' ? val : defaultValue
  } catch (e) {
    return defaultValue
  }
}

function setData(username, key, value) {
  try {
    const fullKey = getStorageKey(username, key)
    wx.setStorageSync(fullKey, value)
  } catch (e) { /* ignore */ }
}

module.exports = {
  shuffle,
  pickRandom,
  MODE_CONFIG,
  MODE_LIST,
  generateOptions,
  getData,
  setData,
  getStorageKey
}
