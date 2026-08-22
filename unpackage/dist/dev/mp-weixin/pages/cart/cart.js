"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const mixins_tabbarBadge = require("../../mixins/tabbar-badge.js");
if (!Array) {
  const _easycom_my_address2 = common_vendor.resolveComponent("my-address");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_my_goods2 = common_vendor.resolveComponent("my-goods");
  const _easycom_uni_swipe_action_item2 = common_vendor.resolveComponent("uni-swipe-action-item");
  const _easycom_uni_swipe_action2 = common_vendor.resolveComponent("uni-swipe-action");
  const _easycom_my_settle2 = common_vendor.resolveComponent("my-settle");
  (_easycom_my_address2 + _easycom_uni_icons2 + _easycom_my_goods2 + _easycom_uni_swipe_action_item2 + _easycom_uni_swipe_action2 + _easycom_my_settle2)();
}
const _easycom_my_address = () => "../../components/my-address/my-address.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_my_goods = () => "../../components/my-goods/my-goods.js";
const _easycom_uni_swipe_action_item = () => "../../uni_modules/uni-swipe-action/components/uni-swipe-action-item/uni-swipe-action-item.js";
const _easycom_uni_swipe_action = () => "../../uni_modules/uni-swipe-action/components/uni-swipe-action/uni-swipe-action.js";
const _easycom_my_settle = () => "../../components/my-settle/my-settle.js";
if (!Math) {
  (_easycom_my_address + _easycom_uni_icons + _easycom_my_goods + _easycom_uni_swipe_action_item + _easycom_uni_swipe_action + _easycom_my_settle)();
}
const _sfc_main = {
  __name: "cart",
  setup(__props) {
    const store = common_vendor.useStore();
    const cart = common_vendor.computed(() => store.state.m_cart.cart);
    common_vendor.computed(() => store.getters["m_cart/total"]);
    mixins_tabbarBadge.useTabBarBadge();
    const options = [
      {
        text: "删除",
        // 按钮的文本
        style: {
          backgroundColor: "#C00000"
          // 按钮背景颜色
        }
      }
    ];
    const radioChangeHandler = (e) => {
      store.commit("m_cart/updateGoodsState", e);
    };
    const numberChangeHandler = (e) => {
      store.commit("m_cart/updateGoodsCount", e);
    };
    const swipeActionClickHandler = (goods) => {
      store.commit("m_cart/removeGoodsById", goods.goods_id);
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: cart.value.length !== 0
      }, cart.value.length !== 0 ? {
        b: common_vendor.p({
          type: "shop",
          size: "18"
        }),
        c: common_vendor.f(cart.value, (goods, i, i0) => {
          return {
            a: common_vendor.o(radioChangeHandler, i),
            b: common_vendor.o(numberChangeHandler, i),
            c: "32589976-4-" + i0 + "," + ("32589976-3-" + i0),
            d: common_vendor.p({
              goods,
              ["show-radio"]: true,
              ["show-num"]: true
            }),
            e: common_vendor.o(($event) => swipeActionClickHandler(goods), i),
            f: "32589976-3-" + i0 + ",32589976-2",
            g: i
          };
        }),
        d: common_vendor.p({
          ["right-options"]: options
        })
      } : {
        e: common_assets._imports_0
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/cart/cart.js.map
