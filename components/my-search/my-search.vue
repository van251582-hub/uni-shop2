<template>
	<view class="my-search-container" :style="{'background-color': bgcolor}" @click="searchBoxHandler">
		<view class="my-search-box" :style="{'border-radius': radius + 'px'}">
			<uni-icons type="search" size="17"></uni-icons>
			<text class="placeholder">搜索</text>
		</view>
	</view>



</template>


<script setup>
	import {
		ref
	} from 'vue'
	import {
		onLoad
	} from '@dcloudio/uni-app'

	// 1. 定义 props (替代 Vue 2 的 props 选项)
	const props = defineProps({
		bgcolor: {
			type: String,
			default: '#C00000'
		},
		radius: {
			type: Number,
			default: 18
		}
	})

	// 2. ✅ 新增：定义组件将要向外触发的事件（需要和父组件 @click 对应）
	const emit = defineEmits(['click'])

	const wh = ref(0)

	
	
	
	onLoad(() => {
		const sysInfo = uni.getSystemInfoSync()
		// 可用高度 = 屏幕高度 - navigationBar高度 - tabBar高度 - 自定义的search组件高度
		wh.value = sysInfo.windowHeight - 50
	})
	
	
	// 3. ✅ 新增：点击搜索框时，触发父组件传入的 click 事件
	const searchBoxHandler = () => {
		// Vue 2 写的是 this.$emit('click')
		// Vue 3 写法：
		emit('click')
	}
	
	
</script>



<style lang="scss">
	.my-search-container {
		// background-color: #c00000;
		height: 50px;
		padding: 0 10px;
		display: flex;
		align-items: center;
	}

	.my-search-box {
		height: 36px;
		background-color: #ffffff;
		// border-radius: 15px;
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: center;

		.placeholder {
			font-size: 15px;
			margin-left: 5px;
		}
	}
</style>