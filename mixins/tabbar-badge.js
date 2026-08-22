// mixins/tabbar-badge.js
import { computed, watch } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { useStore } from 'vuex'

export function useTabBarBadge() {
  const store = useStore()

  const total = computed(() => store.getters['m_cart/total'])

  const setBadge = () => {
    // 判断是否为 TabBar 页面
    const pages = getCurrentPages()
    if (pages.length === 0) return
    
    const currentPage = pages[pages.length - 1]
    const route = currentPage.route || ''
    const tabBarPages = ['pages/home/home', 'pages/cate/cate', 'pages/cart/cart', 'pages/my/my']
    
    // 只有 TabBar 页面才设置角标
    if (!tabBarPages.includes(route)) {
      return
    }

    const count = total.value || 0
    if (count > 0) {
      uni.setTabBarBadge({
        index: 2,
        text: count > 99 ? '99+' : String(count)
      })
    } else {
      uni.removeTabBarBadge({
        index: 2
      })
    }
  }

  onShow(() => {
    setBadge()
  })

  watch(total, () => {
    setBadge()
  }, { immediate: true })
}