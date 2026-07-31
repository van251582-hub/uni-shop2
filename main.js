// #ifndef VUE3
import Vue from 'vue'
import App from './App'

Vue.config.productionTip = false
App.mpType = 'app'

const app = new Vue({
    ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import App from './App.vue'

//  导入网络请求包
import { $http } from '@escook/request-miniprogram'

// 把 $http 挂载到 uni 全局对象上（修正为大写 $http）
uni.$http = $http

//配置请求跟路径
$http.baseUrl='https://api-hmugo-web.itheima.net'

// 请求拦截器
$http.beforeRequest = function(options) {
  uni.showLoading({
    title: '数据加载中'
  })
}

// 响应拦截器
$http.afterRequest = function(options) {
  uni.hideLoading()
}

//封装弹窗的方法
uni.$showMsg=function(title ='数据请求失败!',duration=1500){
	uni.showToast({
		title,
		duration,
		icon:'none'
	})
}


//  导出 createApp 函数（唯一的一份）
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif