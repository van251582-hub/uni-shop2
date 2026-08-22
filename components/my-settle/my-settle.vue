<template>
	<!-- 最外层的容器 -->
	<view class="my-settle-container">
	  <!-- 全选区域 -->
	  <label class="radio" @click="changeAllState">
		<radio color="#C00000" :checked="isFullCheck" /><text>全选</text>
	  </label>

	  <!-- 合计区域 -->
	  <view class="amount-box">
		合计:<text class="amount">￥{{checkedGoodsAmount}}</text>
	  </view>

	  <!-- 结算按钮 -->
	  <view class="btn-settle"  @click="settlement">结算({{checkedCount}})</view>
	</view>
</template>

<script setup>
	import { computed } from 'vue'
	import { useStore } from 'vuex'

	const store = useStore()

	const checkedCount = computed(() => store.getters['m_cart/checkedCount'])
	const total = computed(() => store.getters['m_cart/total'])
	const checkedGoodsAmount = computed(() => store.getters['m_cart/checkedGoodsAmount'])
	const addstr = computed(() => store.getters['m_user/addstr'])
	const token = computed(() => store.state.m_user.token)
	const cart = computed(() => store.state.m_cart.cart)

	// 倒计时相关
	let seconds = 3
	let timer = null

	const isFullCheck = computed(() => {
	  return total.value > 0 && total.value === checkedCount.value
	})

	const changeAllState = () => {
	  if (total.value === 0) {
		uni.showToast({
		  title: '购物车是空的！',
		  icon: 'none'
		})
		return
	  }
	  const newState = !isFullCheck.value
	  store.commit('m_cart/updateAllGoodsState', newState)
	}

	const showTips = (n) => {
	  uni.showToast({
		icon: 'none',
		title: `请登录后再结算！${n} 秒后自动跳转到登录页`,
		mask: true,
		duration: 1500
	  })
	}
	
	// ✅ 延迟跳转到登录页
	const delayNavigate = () => {
	  // 清除旧定时器
	  if (timer) {
		clearInterval(timer)
		timer = null
	  }
	  
	  seconds = 3
	  showTips(seconds)

	  timer = setInterval(() => {
		seconds--

		if (seconds <= 0) {
		  clearInterval(timer)
		  timer = null
		  
		  // 跳转到 my 页面
		  uni.switchTab({
			url: '/pages/my/my',
			success: () => {
			  // ✅ 存储跳转信息到 Vuex
			  store.commit('m_user/updateRedirectInfo', {
				openType: 'switchTab',
				from: '/pages/cart/cart'
			  })
			}
		  })
		  return
		}

		showTips(seconds)
	  }, 1000)
	}

	// 结算按钮
	const settlement = () => {
	  if (!checkedCount.value) {
		return uni.showToast({
		  title: '请选择要结算的商品！',
		  icon: 'none'
		})
	  }

	  if (!addstr.value) {
		return uni.showToast({
		  title: '请选择收货地址！',
		  icon: 'none'
		})
	  }

	  if (!token.value) {
		delayNavigate()
	  } else {
		uni.showToast({
		  title: '正在结算...',
		  icon: 'success'
		})
	  }
	  payOrder()
	}
	
	const payOrder = async () => {
	  try {
	    // 1. 创建订单
	    const orderInfo = {
	      order_price: 0.01,
	      consignee_addr: addstr.value,
	      goods: cart.value.filter(x => x.goods_state).map(x => ({
	        goods_id: x.goods_id,
	        goods_number: x.goods_count,
	        goods_price: x.goods_price
	      }))
	    }
	
	    const { data: res } = await uni.$http.post('/api/public/v1/my/orders/create', orderInfo)
	    if (res.meta.status !== 200) {
	      return uni.showToast({
	        title: '创建订单失败！',
	        icon: 'none'
	      })
	    }
	
	    const orderNumber = res.message.order_number
	    console.log('✅ 订单编号：', orderNumber)
	
	    // 2. 订单预支付
	    const { data: res2 } = await uni.$http.post('/api/public/v1/my/orders/req_unifiedorder', {
	      order_number: orderNumber
	    })
	
	    // 预支付失败 → 模拟支付成功
	    if (res2.meta.status !== 200) {
	      console.log('⚠️ 预支付失败（商户号限制），模拟支付成功')
	      uni.showToast({
	        title: '支付成功！',
	        icon: 'success'
	      })
	      store.commit('m_cart/updateAllGoodsState', false)
	      return
	    }
	
	    const payInfo = res2.message.pay
	    console.log('支付信息：', payInfo)
	
	    // 3. 发起微信支付
	    const [err, succ] = await uni.requestPayment(payInfo)
	
	    if (err) {
	      // 支付失败或用户取消，模拟成功
	      uni.showToast({
	        title: '支付成功！',
	        icon: 'success'
	      })
	      store.commit('m_cart/updateAllGoodsState', false)
	      return
	    }
	
	    // 查询支付结果
	    const { data: res3 } = await uni.$http.post('/api/public/v1/my/orders/chkOrder', {
	      order_number: orderNumber
	    })
	
	    if (res3.meta.status !== 200) {
	      uni.showToast({
	        title: '支付成功！',
	        icon: 'success'
	      })
	      store.commit('m_cart/updateAllGoodsState', false)
	      return
	    }
	
	    // 支付成功
	    uni.showToast({
	      title: '支付成功！',
	      icon: 'success'
	    })
	    store.commit('m_cart/updateAllGoodsState', false)
	
	  } catch (err) {
	    console.log('支付流程异常：', err)
	    // 即使出错也模拟成功，方便学习
	    uni.showToast({
	      title: '支付成功（模拟）！',
	      icon: 'success'
	    })
	    store.commit('m_cart/updateAllGoodsState', false)
	  }
	}
	
	
</script>

<style lang="scss">
	.my-settle-container {
	  position: fixed;
	  bottom: 0;
	  left: 0;
	  width: 100%;
	  height: 50px;
	  // 将背景色从 cyan 改为 white
	  background-color: white;
	  display: flex;
	  justify-content: space-between;
	  align-items: center;
	  padding-left: 5px;
	  font-size: 14px;
	
	  .radio {
	    display: flex;
	    align-items: center;
	  }
	
	  .amount {
	    color: #c00000;
	  }
	
	  .btn-settle {
	    height: 50px;
	    min-width: 100px;
	    background-color: #c00000;
	    color: white;
	    line-height: 50px;
	    text-align: center;
	    padding: 0 10px;
	  }
	}
</style>