<template>
  <view class="login-container">
    <!-- 提示登录的图标 -->
    <uni-icons type="contact-filled" size="100" color="#AFAFAF"></uni-icons>
    <!-- 登录按钮 -->
   <!-- 可以从 @getuserinfo 事件处理函数的形参中，获取到用户的基本信息 -->
   <button type="primary" class="btn-login" @click="getUserProfile">一键登录</button>
    <!-- 登录提示 -->
    <view class="tips-text">登录后尽享更多权益</view>
  </view>
</template>
<script setup>
	import { useStore } from 'vuex'
	import { ref, computed, watch } from 'vue'
	
	const store = useStore()
	const token = computed(() => store.state.m_user.token )
	const redirectInfo = computed(() => store.state.m_user.redirectInfo)
	
	// ✅ 修复：在函数中调用 uni.getUserProfile
	const getUserProfile = () => {
	  uni.getUserProfile({
	    desc: '用于完善用户资料',
	    success: (res) => {
			console.log('获取用户信息成功：', res)
			store.commit('m_user/updateUserInfo', res.userInfo)
			
			getToken(res)
	    },
		fail: (err) => {
			console.log('用户拒绝授权：', err)
			uni.showToast({
				title: '您拒绝了授权',
				icon: 'none'
			  })
			}
	  })
	}
	
	
	// ✅ 推荐的写法
	const getToken = async (info) => {
		
		
	
	  try {
	    // 1. 调用 uni.login
	    const res = await uni.login()
	
	    // 2. 判断是否获取成功
	    if (res.errMsg !== 'login:ok') {
	      return uni.showToast({
	        title: '登录失败！',
	        icon: 'none'
	      })
	    }
	
		// 准备参数对象
		const query = {
			code: res.code,
			encryptedData: info.encryptedData,
			iv: info.iv,
			rawData: info.rawData,
			signature: info.signature
		  }
		  
		  // 换取 token
		const { data: loginResult } = await uni.$http.post('/api/public/v1/users/wxlogin', query)
		if (loginResult.meta.status !== 400) return uni.$showMsg('登录失败！')
		   store.commit('m_user/updateToken',res.code)
		   navigateBack()
		  
		   uni.$showMsg('登录成功')

	  } catch (err) {
	    // 捕获 uni.login 本身的错误（比如网络异常）
	    console.log('登录失败：', err)
	    uni.showToast({
	      title: '登录失败，请重试',
	      icon: 'none'
	    })
	  }
	}
	
	// 返回登录之前的页面
	const navigateBack = () => {
	  // redirectInfo 不为 null，并且导航方式为 switchTab
	  if (redirectInfo.value && redirectInfo.value.openType === 'switchTab') {
	    // 调用 uni.switchTab API 进行页面的导航
	    uni.switchTab({
	      url: redirectInfo.value.from,
	      // 导航完成之后（无论成功还是失败），把 redirectInfo 重置为 null
	      complete: () => {
	        store.commit('m_user/updateRedirectInfo', null)
	      }
	    })
	  }
	}
	
	
</script>

<style lang="scss">
	.login-container {
	  // 登录盒子的样式
	  height: 750rpx;
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  justify-content: center;
	  background-color: #f8f8f8;
	  position: relative;
	  overflow: hidden;
	
	  // 绘制登录盒子底部的半椭圆造型
	  &::after {
	    content: ' ';
	    display: block;
	    position: absolute;
	    width: 100%;
	    height: 40px;
	    left: 0;
	    bottom: 0;
	    background-color: white;
	    border-radius: 100%;
	    transform: translateY(50%);
	  }
	
	  // 登录按钮的样式
	  .btn-login {
	    width: 90%;
	    border-radius: 100px;
	    margin: 15px 0;
	    background-color: #c00000;
	  }
	
	  // 按钮下方提示消息的样式
	  .tips-text {
	    font-size: 12px;
	    color: gray;
	  }
	}
</style>