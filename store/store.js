// store/store.js
import { createStore } from 'vuex'
import moduleCart from './cart.js'
import moduleUser from './user.js'

const store = createStore({
  modules: {
    // 挂载购物车的 vuex 模块，访问路径为 m_cart
    m_cart: moduleCart,
	// 挂载用户的 vuex 模块，访问路径为 m_user
	m_user: moduleUser,
  },
})

export default store