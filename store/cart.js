// store/cart.js
export default {
	// 1. 为当前模块开启命名空间
	namespaced: true,

	// 2. 模块的 state 数据
	state: () => ({
		// 购物车的数组，每个商品包含：
		// { goods_id, goods_name, goods_price, goods_count, goods_small_logo, goods_state }
		cart: JSON.parse(uni.getStorageSync('cart') || '[]'),
	}),

	// 3. 模块的 mutations 方法
	mutations: {
		// 加入购物车功能
		addToCart(state, goods) {
			// 根据提交商品的 goods_id 查询购物车中是否存在该商品
			const findResult = state.cart.find((x) => x.goods_id === goods.goods_id)

			if (!findResult) {
				// 如果不存在，直接 push
				state.cart.push(goods)
			} else {
				// 如果存在，数量 +1
				findResult.goods_count++
			}

			// 通过 commit 触发本地持久化存储
			this.commit('m_cart/saveToStorage')
		},

		// 将购物车数据本地持久化存储
		saveToStorage(state) {
			uni.setStorageSync('cart', JSON.stringify(state.cart))
		},


		// 更新购物车中商品的勾选状态
		updateGoodsState(state, goods) {
			const findResult = state.cart.find(x => x.goods_id === goods.goods_id)

			if (findResult) {
				findResult.goods_state = goods.goods_state
				this.commit('m_cart/saveToStorage')
			}

		},

		// 更新购物车中商品的数量
		updateGoodsCount(state, goods) {
			// 根据 goods_id 查询购物车中对应商品的信息对象
			const findResult = state.cart.find(x => x.goods_id === goods.goods_id)

			if (findResult) {
				// 更新对应商品的数量
				findResult.goods_count = goods.goods_count
				// 持久化存储到本地
				this.commit('m_cart/saveToStorage')
			}
		},

		// 根据 Id 从购物车中删除对应的商品信息
		removeGoodsById(state, goods_id) {
			// 调用数组的 filter 方法进行过滤
			state.cart = state.cart.filter(x => x.goods_id !== goods_id)
			// 持久化存储到本地
			this.commit('m_cart/saveToStorage')
		},
		
		// 更新所有商品的勾选状态
		updateAllGoodsState(state, newState) {
		  // 创建新数组替换整个 state.cart
		  state.cart = state.cart.map(item => ({
		    ...item,
		    goods_state: newState
		  }))
		  this.commit('m_cart/saveToStorage')
		},
		
		

	},

	// 4. 模块的 getters 属性
	getters: {
		// 统计购物车中商品的总数量
		total(state) {
			return state.cart.reduce((sum, item) => sum += item.goods_count, 0)
		},
		checkedCount(state){
			return state.cart.filter(x => x.goods_state).reduce((total,item)=> total += item.goods_count,0)
		},
		// 已勾选的商品的总价
		checkedGoodsAmount(state) {
		  // 先使用 filter 方法，从购物车中过滤器已勾选的商品
		  // 再使用 reduce 方法，将已勾选的商品数量 * 单价之后，进行累加
		  // reduce() 的返回值就是已勾选的商品的总价
		  // 最后调用 toFixed(2) 方法，保留两位小数
		  return state.cart.filter(x => x.goods_state)
		                   .reduce((total, item) => total += item.goods_count * item.goods_price, 0)
		                   .toFixed(2)
		}
	}
}