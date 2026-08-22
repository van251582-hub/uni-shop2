// #ifdef VUE3
import { createSSRApp } from 'vue'
import App from './App.vue'
import store from './store/store.js'
import { $http } from '@escook/request-miniprogram'

// 把 $http 挂载到 uni 全局对象上
uni.$http = $http

// 配置请求根路径
$http.baseUrl = 'https://api-hmugo-web.itheima.net'

// ✅ 固定 token（测试用）
const FIXED_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjIzLCJpYXQiOjE1NjQ3MzAwNzksImV4cCI6MTAwMTU2NDczMDA3OH0.YPt-XeLnjV-_1ITaXGY2FhxmCe4NvXuRnRB8OMCfnPo'

// 请求拦截器
$http.beforeRequest = function(options) {
  uni.showLoading({
    title: '数据加载中'
  })
  console.log('请求URL:', options.url)

  // 判断请求的是否为有权限的 API 接口
  if (options.url.indexOf('/my/') !== -1) {
    // ✅ 使用固定 token
    options.header = {
      ...options.header,
      Authorization: FIXED_TOKEN
    }
    console.log('✅ 已添加固定token')
  }
}

// 响应拦截器
$http.afterRequest = function(options) {
  uni.hideLoading()
}

// 封装弹窗的方法
uni.$showMsg = function(title = '数据请求失败!', duration = 1500) {
  uni.showToast({
    title,
    duration,
    icon: 'none'
  })
}

export function createApp() {
  const app = createSSRApp(App)
  app.use(store)
  return {
    app
  }
}
// #endif