<template>
	<view>

		<!-- 使用自定义的搜索组件 -->
		<view class="search-box">
		  <my-search @click="gotoSearch"></my-search>
		</view>
	
		<!-- 轮播图区域 -->
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
			<swiper-item v-for="(item, i) in swiperList" :key="i">
				<navigator class="swiper-item" :url="'/subpkg/goods_detail/goods_detail?goods_id=' + item.goods_id">
					<image :src="item.image_src" mode="aspectFill"></image>
				</navigator>
			</swiper-item>
		</swiper>

		<!-- 分类导航区域 -->
		<view class="nav-list">
			<view class="nav-item" v-for="(item, i) in navList" :key="i" @click="navClickHandler(item)">
				<image :src="item.image_src" class="nav-img"></image>
			</view>
		</view>

		<!-- 楼层区域 -->
		<view class="floor-list">
			<!-- 楼层 item -->
			<view class="floor-item" v-for="(item, i) in floorList" :key="i">
				<!-- 楼层标题 -->
				<image :src="item.floor_title.image_src" class="floor-title"></image>

				<!-- 楼层图片区域 -->
				<view class="floor-img-box">
					<!-- 左侧 1 张大图盒子 -->
					<navigator class="left-img-box" :url="item.product_list[0].url">
						<image :src="item.product_list[0].image_src"
							:style="{ width: item.product_list[0].image_width + 'rpx' }" mode="widthFix"></image>
					</navigator>

					<!-- 右侧 4 张小图盒子 -->
					<view class="right-img-box">
						<!-- 使用 block 隔离 v-for，解决 v-if 无法过滤 index 0 的问题 -->
						<block v-for="(item2, i2) in item.product_list" :key="i2">
							<navigator class="right-img-item" v-if="i2 !== 0" :url="item2.url">
								<image :src="item2.image_src" :style="{ width: item2.image_width + 'rpx' }"
									mode="widthFix"></image>
							</navigator>
						</block>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {ref} from 'vue'
	import {onLoad} from '@dcloudio/uni-app'
	import { useTabBarBadge } from '@/mixins/tabbar-badge.js'
	
	useTabBarBadge()

	// 1. 响应式数据
	const swiperList = ref([])
	const navList = ref([])
	const floorList = ref([])

	// 2. 获取轮播图数据
	const getSwiperList = async () => {
		const {
			data: res
		} = await uni.$http.get('/api/public/v1/home/swiperdata')
		if (res.meta.status !== 200) return uni.$showMsg()
		swiperList.value = res.message
	}

	// 3. 获取分类导航数据
	const getNavList = async () => {
		const {
			data: res
		} = await uni.$http.get('/api/public/v1/home/catitems')
		if (res.meta.status !== 200) return uni.$showMsg()
		navList.value = res.message
	}

	// 4. 点击分类导航
	const navClickHandler = (item) => {
		if (item.name === '分类') {
			uni.switchTab({
				url: '/pages/cate/cate'
			})
		}
	}

	// 5. 获取楼层数据
	const getFloorList = async () => {
		const {
			data: res
		} = await uni.$http.get('/api/public/v1/home/floordata')
		if (res.meta.status !== 200) return uni.$showMsg()

		// 预处理 url 地址
		res.message.forEach(floor => {
			floor.product_list.forEach(prod => {
				prod.url = '/subpkg/goods_list/goods_list?' + prod.navigator_url.split('?')[1]
			})
		})

		floorList.value = res.message
	}
	
	
	const gotoSearch =() =>{
		uni.navigateTo({
			url: '/subpkg/search/search'
		})
	}


	// 7. 页面加载声明周期
	onLoad(() => {
		getSwiperList()
		getNavList()
		getFloorList()
	})
</script>

<style lang="scss">
	// 轮播图样式
	swiper {
		height: 330rpx;

		.swiper-item,
		image {
			width: 100%;
			height: 100%;
		}
	}

	// 分类导航样式
	.nav-list {
		display: flex;
		justify-content: space-around;
		margin: 15px 0;

		.nav-img {
			width: 128rpx;
			height: 140rpx;
		}
	}

	// 楼层标题样式
	.floor-title {
		height: 60rpx;
		width: 100%;
		display: flex;
	}

	// 楼层图片区域样式
	.floor-img-box {
		display: flex;
		padding-left: 10rpx;

		.left-img-box {
			display: flex;
		}

		.right-img-box {
			display: flex;
			flex-wrap: wrap;
			justify-content: space-around;
		}
	}

	// 搜索框吸顶样式
	.search-box {
		position: sticky;
		top: 0;
		z-index: 999;
	}
	
	.search-box {
	  // 设置定位效果为“吸顶”
	  position: sticky;
	  // 吸顶的“位置”
	  top: 0;
	  // 提高层级，防止被轮播图覆盖
	  z-index: 999;
	}
	
	
</style>