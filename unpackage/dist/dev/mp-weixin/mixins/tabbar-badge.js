"use strict";
const common_vendor = require("../common/vendor.js");
function useTabBarBadge() {
  const store = common_vendor.useStore();
  const total = common_vendor.computed(() => store.getters["m_cart/total"]);
  const setBadge = () => {
    const pages = getCurrentPages();
    if (pages.length === 0)
      return;
    const currentPage = pages[pages.length - 1];
    const route = currentPage.route || "";
    const tabBarPages = ["pages/home/home", "pages/cate/cate", "pages/cart/cart", "pages/my/my"];
    if (!tabBarPages.includes(route)) {
      return;
    }
    const count = total.value || 0;
    if (count > 0) {
      common_vendor.index.setTabBarBadge({
        index: 2,
        text: count > 99 ? "99+" : String(count)
      });
    } else {
      common_vendor.index.removeTabBarBadge({
        index: 2
      });
    }
  };
  common_vendor.onShow(() => {
    setBadge();
  });
  common_vendor.watch(total, () => {
    setBadge();
  }, { immediate: true });
}
exports.useTabBarBadge = useTabBarBadge;
//# sourceMappingURL=../../.sourcemap/mp-weixin/mixins/tabbar-badge.js.map
