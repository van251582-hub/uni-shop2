"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "my-settle",
  setup(__props) {
    const store = common_vendor.useStore();
    const checkedCount = common_vendor.computed(() => store.getters["m_cart/checkedCount"]);
    const total = common_vendor.computed(() => store.getters["m_cart/total"]);
    const checkedGoodsAmount = common_vendor.computed(() => store.getters["m_cart/checkedGoodsAmount"]);
    const isFullCheck = common_vendor.computed(() => {
      return total.value > 0 && total.value === checkedCount.value;
    });
    const changeAllState = () => {
      if (total.value === 0) {
        common_vendor.index.showToast({
          title: "购物车是空的！",
          icon: "none"
        });
        return;
      }
      const newState = !isFullCheck.value;
      store.commit("m_cart/updateAllGoodsState", newState);
    };
    return (_ctx, _cache) => {
      return {
        a: isFullCheck.value,
        b: common_vendor.o(changeAllState, "81"),
        c: common_vendor.t(checkedGoodsAmount.value),
        d: common_vendor.t(checkedCount.value)
      };
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-settle/my-settle.js.map
