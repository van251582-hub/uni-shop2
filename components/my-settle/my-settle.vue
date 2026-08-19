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
	  <view class="btn-settle">结算({{checkedCount}})</view>
	</view>
</template>

<script setup>
	import { ref, computed, watch } from 'vue'
	import { useStore } from 'vuex'
	
	const store = useStore()
	const checkedCount = computed(() => store.getters['m_cart/checkedCount'])
	const total = computed(() => store.getters['m_cart/total'])
	const checkedGoodsAmount=computed(() => store.getters['m_cart/checkedGoodsAmount'])
	
	
	
	const isFullCheck = computed(() => {
	  // 购物车不为空，且所有商品都被选中
	  return total.value > 0 && total.value === checkedCount.value
	})
	
	
	// ✅ 全选/取消全选
	const changeAllState = () => {
	  // 如果购物车为空，提示并返回
	  if (total.value === 0) {
	    uni.showToast({
	      title: '购物车是空的！',
	      icon: 'none'
	    })
	    return
	  }
	  
	  // 计算新状态：当前全选状态的取反
	  const newState = !isFullCheck.value
	  
	  // 提交 mutation，更新所有商品的勾选状态
	  store.commit('m_cart/updateAllGoodsState', newState)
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