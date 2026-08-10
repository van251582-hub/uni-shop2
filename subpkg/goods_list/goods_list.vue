<template>
	<view>
		<view class="goods-list">
			<view v-for="(goods, i) in goodsList" :key="i" @click="gotoDetail(goods)">
				<my-goods :goods="goods"></my-goods>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	// 关键改动 1：必须在此处导入 onReachBottom 钩子
	import { onLoad, onReachBottom,onPullDownRefresh } from '@dcloudio/uni-app'

	const queryObj = ref({
		query: '',
		cid: '',
		pagenum: 1, // 恢复为第 1 页
		pagesize: 10
	})

	const goodsList = ref([])
	const total = ref(0)
	const isloading = ref(false)

	const getGoodsList = async (cb) => {
		// 打开节流阀
		isloading.value = true
		
		// 发起请求
		const { data: res } = await uni.$http.get('/api/public/v1/goods/search', queryObj.value)
		
		// 关闭节流阀
		isloading.value = false
		
		cb && cb()
		
		if (res.meta.status !== 200) return uni.$showMsg()
		
		// 拼接追加数据
		goodsList.value = [...goodsList.value, ...res.message.goods]
		total.value = res.message.total
	}

	// 关键改动 2：onReachBottom 现已被正确注册为页面触底生命周期
	onReachBottom(() => {
		// 判断是否还有下一页数据
		if (queryObj.value.pagenum * queryObj.value.pagesize >= total.value) return uni.$showMsg('数据加载完毕！')
		
		// 判断是否还有下一页数据：已加载条数 >= 总条数
		if (queryObj.value.pagenum * queryObj.value.pagesize >= total.value) {
			return uni.$showMsg('数据加载完毕！')
		}

		// 节流判断
		if (isloading.value) return

		// 页码自增并重新发起请求
		queryObj.value.pagenum += 1
		getGoodsList()
	})
	
	
	onPullDownRefresh(()=>{
		//重置关键数据
		queryObj.value.pagenum=1
		total.value=0
		isloading.value=false
		goodsList.value=[]
		
		getGoodsList(() => uni.stopPullDownRefresh())
	})
	
	
	const gotoDetail =(goods)=>{ 
		uni.navigateTo({
		    url: '/subpkg/goods_detail/goods_detail?goods_id=' + goods.goods_id
		  })
	}
	
	
	onLoad((options) => {
		queryObj.value.query = options.query || ''
		queryObj.value.cid = options.cid || ''

		getGoodsList()
	})
</script>

<style lang="scss">
	.goods-item {
		display: flex;
		padding: 10px 5px;
		border-bottom: 1px solid #f0f0f0;

		.goods-item-left {
			margin-right: 5px;

			.goods-pic {
				width: 100px;
				height: 100px;
				display: block;
			}
		}

		.goods-item-right {
			display: flex;
			flex-direction: column;
			justify-content: space-between;

			.goods-name {
				font-size: 13px;
			}

			.goods-price {
				font-size: 16px;
				color: #c00000;
			}
		}
	}
</style>