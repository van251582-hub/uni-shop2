// mixins/tabbar-badge.js
import { computed, watch } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useStore } from 'vuex'

// 导出封装好的组合式函数 (通常以 use 开头命名)
export function useTabBarBadge() {
  const store = useStore()

  // 1. 获取购物车总数量
  const total = computed(() => store.getters['m_cart/total'])

  // 2. 设置 TabBar 角标的方法
  const setBadge = () => {
    // 只有当 total 存在时才设置，防止空值报错
    uni.setTabBarBadge({
      index: 2, // 购物车 tabBar 的索引
      text: total.value + '' // 注意：text 的值必须是字符串
    })
  }

  // 3. 页面每次展示时（onShow），自动设置徽标
  onShow(() => {
    setBadge()
  })

  // 4. 监听 total 变化，当购物车数据增加/减少时实时刷新徽标
  watch(total, () => {
    setBadge()
  })
}