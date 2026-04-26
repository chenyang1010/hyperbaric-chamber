Page({
  data: {
    current: 0
  },
  onLoad() {
    console.log('页面加载')
  },
  bindchange(e) {
    this.setData({
      current: e.detail.current
    })
  }
})