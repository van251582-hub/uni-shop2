<template>
	<view class="goods-item">
		<!-- 商品左侧图片区域 -->
		<view class="goods-item-left">
		  <radio :checked="goods.goods_state" color="#C00000" v-if="showRadio" @click="radioClickHandler"></radio>
		  <image :src="goods.goods_small_logo || defaultPic" class="goods-pic"></image>
		</view>
		
		<!-- 商品右侧信息区域 -->
		<view class="goods-item-right">
			<!-- 商品标题 -->
			<view class="goods-name">{{goods.goods_name}}</view>

			<!-- 商品底部价格与数量控制区域 (保留这唯一一个盒即可) -->
			<view class="goods-info-box">
				<!-- 商品价格 -->
				<view class="goods-price">￥{{tofixed(goods.goods_price)}}</view>
				<!-- 商品数量 selector -->
				<uni-number-box :min="1" :value="goods.goods_count" v-if="showNum" @change="numChangeHandler" ></uni-number-box>
			</view>
		</view>
	</view>
</template>

<script setup>
	const props = defineProps({
	  goods: {
	    type: Object,
	    default: () => ({}),
	  },
	  showRadio: {
	    type: Boolean,
	    default: false,
	  },
	  showNum:{
		type:Boolean,
		default:false
	  }
	})
	
	const emit = defineEmits(['radio-change','num-change'])
	
	const defaultPic = 'https://img.yzcdn.cn/upload_files/2019/12/16/FqL2B-CfoKPqcz-LCQy82i9iXqCq.png'

	const tofixed = (num) => {
	  return Number(num).toFixed(2)
	}
	
	// radio组件的点击事件处理函数
	const radioClickHandler = () => {
		emit('radio-change', {
		  goods_id: props.goods.goods_id,
		  goods_state: !props.goods.goods_state
		})
	}
	
	//
	const numChangeHandler = (val) =>{
		emit('num-change', {
		  goods_id: props.goods.goods_id,
		  goods_count: +val
		})
	}
	
	
</script>

<style lang="scss">
	.goods-item {
		display: flex;
		padding: 10px 5px;
		border-bottom: 1px solid #f0f0f0;

		.goods-item-left {
		  margin-right: 5px;
		  display: flex;
		  justify-content: space-between;
		  align-items: center;
		
		  .goods-pic {
		    width: 100px;
		    height: 100px;
		    display: block;
		  }
		}

		.goods-item-right {
		  display: flex;
		  flex: 1;
		  flex-direction: column;
		  justify-content: space-between;
		
		  .goods-name {
		    font-size: 13px;
		  }
		
		  .goods-info-box {
		    display: flex;
		    align-items: center;
		    justify-content: space-between;
		  }
		
		  .goods-price {
		    font-size: 16px;
		    color: #c00000;
		  }
		}
	}
</style>