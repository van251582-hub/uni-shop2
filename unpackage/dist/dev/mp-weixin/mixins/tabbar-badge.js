"use strict";
const common_vendor = require("../common/vendor.js");
function useTabBarBadge() {
  const store = common_vendor.useStore();
  const total = common_vendor.computed(() => store.getters["m_cart/total"]);
  const setBadge = () => {
    common_vendor.index.setTabBarBadge({
      index: 2,
      // 购物车 tabBar 的索引
      text: total.value + ""
      // 注意：text 的值必须是字符串
    });
  };
  common_vendor.onShow(() => {
    setBadge();
  });
  common_vendor.watch(total, () => {
    setBadge();
  });
}
exports.useTabBarBadge = useTabBarBadge;
//# sourceMappingURL=../../.sourcemap/mp-weixin/mixins/tabbar-badge.js.map
