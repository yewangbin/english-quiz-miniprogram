// app.js
App({
  globalData: {
    userInfo: null,
    serverUrl: 'http://localhost:8000',  // TODO: 部署后改为你的 HTTPS 域名
    currentBank: 'g3-down',
    currentUser: null
  },

  onLaunch() {
    // 从本地缓存恢复用户信息
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
      this.globalData.currentUser = userInfo.username
    }
  },

  // 获取用户唯一标识（微信 openid）
  getOpenId() {
    return new Promise((resolve, reject) => {
      const openid = wx.getStorageSync('openid')
      if (openid) {
        resolve(openid)
        return
      }
      // 实际开发中调 wx.login() 换取 openid
      // 这里先用本地昵称代替
      wx.login({
        success: (res) => {
          // res.code 传给后端换 openid
          // 此处简化处理
          resolve('local_user')
        },
        fail: reject
      })
    })
  }
})
