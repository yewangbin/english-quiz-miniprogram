/**
 * API 请求封装 — 对应后端 server.py 的所有接口
 *
 * 所有请求设 3 秒超时，后端没启动时静默失败
 * 所有数据优先走本地缓存，API 只做同步备份
 */

const app = getApp()

function getServerUrl() {
  return app.globalData.serverUrl || 'http://localhost:8000'
}

/**
 * 发起请求，3 秒超时
 * 业务代码永远 .catch(() => {}) 静默处理
 */
function request(method, path, data = null) {
  return new Promise((resolve, reject) => {
    const reqTask = wx.request({
      url: getServerUrl() + path,
      method: method,
      data: data,
      header: { 'Content-Type': 'application/json' },
      timeout: 3000,  // 3 秒超时，避免卡住 UI
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else {
          reject({ code: res.statusCode, msg: res.data?.detail || '请求失败' })
        }
      },
      fail: (err) => {
        console.warn('[API] 请求失败（后端未启动？）:', path, err.errMsg || err)
        reject(err)
      }
    })
  })
}

// ─── 用户 API ──────────────────────────────────────────

/** 创建或获取已有用户 */
function createUser(username) {
  return request('POST', '/api/users', { username })
}

/** 获取用户数据 */
function getUserData(username) {
  return request('GET', `/api/users/${encodeURIComponent(username)}/data`)
}

/** 保存用户数据 */
function saveUserData(username, data) {
  return request('PUT', `/api/users/${encodeURIComponent(username)}/data`, data)
}

/** 列出所有用户 */
function listUsers() {
  return request('GET', '/api/users')
}

// ─── 会话 API ──────────────────────────────────────────

/** 提交答题记录 */
function createSession(record) {
  return request('POST', '/api/sessions', record)
}

/** 获取会话列表 */
function listSessions(params = {}) {
  const query = []
  if (params.username) query.push(`username=${encodeURIComponent(params.username)}`)
  if (params.mode) query.push(`mode=${encodeURIComponent(params.mode)}`)
  if (params.limit) query.push(`limit=${params.limit}`)
  if (params.offset) query.push(`offset=${params.offset}`)
  const qs = query.length ? '?' + query.join('&') : ''
  return request('GET', '/api/sessions' + qs)
}

/** 获取单个会话详情 */
function getSession(sessionId) {
  return request('GET', `/api/sessions/${sessionId}`)
}

/** 删除会话 */
function deleteSession(sessionId) {
  return request('DELETE', `/api/sessions/${sessionId}`)
}

// ─── 统计 API ──────────────────────────────────────────

/** 获取统计数据 */
function getStats(username = null) {
  const qs = username ? `?username=${encodeURIComponent(username)}` : ''
  return request('GET', '/api/stats' + qs)
}

// ─── 错题本 API ────────────────────────────────────────

/** 获取错词列表 */
function listErrorWords(mastered = null, limit = 100) {
  const params = []
  if (mastered !== null) params.push(`mastered=${mastered}`)
  params.push(`limit=${limit}`)
  return request('GET', '/api/error-words?' + params.join('&'))
}

/** 标记掌握 */
function markMastered(word, mastered = true) {
  return request('PUT', `/api/error-words/${encodeURIComponent(word)}/mastered`, { mastered })
}

module.exports = {
  createUser, getUserData, saveUserData, listUsers,
  createSession, listSessions, getSession, deleteSession,
  getStats, listErrorWords, markMastered
}
