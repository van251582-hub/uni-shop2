<template>
	<view>
		<view class="search-box">
		  <!-- 使用 uni-ui 提供的搜索组件 -->
		  <uni-search-bar @input="input" :radius="100" cancelButton="none"></uni-search-bar>
		</view>
	</view>

	<!-- 搜索建议列表 -->
	<view class="sugg-list">
	  <view class="sugg-item" v-for="(item, i) in searchResults" :key="i" @click="gotoDetail(item.goods_id)">
	    <view class="goods-name">{{item.goods_name}}</view>
	    <uni-icons type="arrowright" size="16"></uni-icons>
	  </view>
	  
	<!-- 搜索历史 -->
	<view class="history-box">
	  <!-- 标题区域 -->
	  <view class="history-title">
	    <text>搜索历史</text>
	    <uni-icons type="trash" size="17" @click="cleanHistory"></uni-icons>
	  </view>
	  <!-- 列表区域 -->
	  <view class="history-list" v-if="histories.length !== 0">
	    <uni-tag :text="item" v-for="(item, i) in  histories" :key="i" @click="gotoGoodsList(item)"></uni-tag>
	  </view>
	</view>
	  
	</view>

</template>

<script setup>
	import {
		ref,computed
	} from 'vue'
	import {
		onLoad
	} from '@dcloudio/uni-app'
	
	
	// 1. 定义防抖的延时器 timerId (对应 Vue2 的 timer: null)
	const timer = ref(null)
	
	// 2. 定义搜索关键词 (对应 Vue2 的 kw: '')
	const kw = ref('')
	
	const searchResults=ref([])
	
	
	
	const historyList= ref([])
	
	// 3. 修改 input 事件处理函数
	const input = (e) => {
	  // 清除 timer 对应的延时器
	  clearTimeout(timer.value)
	
	  // 重新启动一个延时器，并把 timerId 赋值给 timer.value
	  timer.value = setTimeout(() => {
	    // 如果 500 毫秒内，没有触发新的输入事件，则为搜索关键词赋值
	    kw.value = e
		
		getSearhList()
		
		
	    console.log(kw.value)
	  }, 500)
	}
	
	const getSearhList = async()=>{
		if(kw.value.length === 0){
			searchResults.value=[]
						
			return 
		}
		const { data: res } = await uni.$http.get('/api/public/v1/goods/qsearch', { query: kw.value})
		if (res.meta.status !== 200) return uni.$showMsg()
		searchResults.value = res.message
		
		saveSearchHistory()
	}
	
	
	const gotoDetail =(goods_id)=>{
		uni.navigateTo({
		    // 指定详情页面的 URL 地址，并传递 goods_id 参数
		    url: '/subpkg/goods_detail/goods_detail?goods_id=' + goods_id
		  })
	}
		
	const saveSearchHistory =()=>{
		// historyList.value.push(kw.value)
		const set=new Set(historyList.value)
		set.delete(kw.value)
		set.add(kw.value)
		
		historyList.value=Array.from(set)
		
		// 对搜索历史数据，进行持久化的存储
		uni.setStorageSync('kw', JSON.stringify(historyList.value))
		
		
	}
	
	
	const histories = computed(() => {
	  // 注意：不能用 historyList.reverse()，会改原数组
	  // 用展开运算符新建一个副本再反转
	  return [...historyList.value].reverse()
	})
	
	// 清空搜索历史记录
	const cleanHistory =()=>{
		historyList.value = []
		uni.setStorageSync('kw', '[]')
	}
	
	const gotoGoodsList=()=>{
		uni.navigateTo({
		    url: '/subpkg/goods_list/goods_list?query=' + kw
		  })
	}
	
	
	onLoad(() => {
		historyList.value=JSON.parse(uni.getStorageSync('kw') || '[]')
		
	
	})
	
	
	
</script>




<style lang="scss">
.uni-searchbar {
  /* #ifndef APP-NVUE */
  display: flex;
  /* #endif */
  flex-direction: row;
  position: relative;
  padding: 16rpx;
  /* 将默认的 #FFFFFF 改为 #C00000 */
  background-color: #c00000;
}

.search-box {
  position: sticky;
  top: 0;
  z-index: 999;
}


.sugg-list {
  padding: 0 5px;

  .sugg-item {
    font-size: 12px;
    padding: 13px 0;
    border-bottom: 1px solid #efefef;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .goods-name {
      // 文字不允许换行（单行文本）
      white-space: nowrap;
      // 溢出部分隐藏
      overflow: hidden;
      // 文本溢出后，使用 ... 代替
      text-overflow: ellipsis;
      margin-right: 3px;
    }
  }
}


.history-box {
  padding: 0 5px;

  .history-title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    font-size: 13px;
    border-bottom: 1px solid #efefef;
  }

  .history-list {
    display: flex;
    flex-wrap: wrap;

    .uni-tag {
      margin-top: 5px;
      margin-right: 5px;
    }
  }
}


</style>