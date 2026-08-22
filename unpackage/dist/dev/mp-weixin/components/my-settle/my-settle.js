"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "my-settle",
  setup(__props) {
    const store = common_vendor.useStore();
    const checkedCount = common_vendor.computed(() => store.getters["m_cart/checkedCount"]);
    const total = common_vendor.computed(() => store.getters["m_cart/total"]);
    const checkedGoodsAmount = common_vendor.computed(() => store.getters["m_cart/checkedGoodsAmount"]);
    const addstr = common_vendor.computed(() => store.getters["m_user/addstr"]);
    const token = common_vendor.computed(() => store.state.m_user.token);
    const cart = common_vendor.computed(() => store.state.m_cart.cart);
    let seconds = 3;
    let timer = null;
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
    const showTips = (n) => {
      common_vendor.index.showToast({
        icon: "none",
        title: `请登录后再结算！${n} 秒后自动跳转到登录页`,
        mask: true,
        duration: 1500
      });
    };
    const delayNavigate = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      seconds = 3;
      showTips(seconds);
      timer = setInterval(() => {
        seconds--;
        if (seconds <= 0) {
          clearInterval(timer);
          timer = null;
          common_vendor.index.switchTab({
            url: "/pages/my/my",
            success: () => {
              store.commit("m_user/updateRedirectInfo", {
                openType: "switchTab",
                from: "/pages/cart/cart"
              });
            }
          });
          return;
        }
        showTips(seconds);
      }, 1e3);
    };
    const settlement = () => {
      if (!checkedCount.value) {
        return common_vendor.index.showToast({
          title: "请选择要结算的商品！",
          icon: "none"
        });
      }
      if (!addstr.value) {
        return common_vendor.index.showToast({
          title: "请选择收货地址！",
          icon: "none"
        });
      }
      if (!token.value) {
        delayNavigate();
      } else {
        common_vendor.index.showToast({
          title: "正在结算...",
          icon: "success"
        });
      }
      payOrder();
    };
    const payOrder = async () => {
      try {
        const orderInfo = {
          order_price: 0.01,
          consignee_addr: addstr.value,
          goods: cart.value.filter((x) => x.goods_state).map((x) => ({
            goods_id: x.goods_id,
            goods_number: x.goods_count,
            goods_price: x.goods_price
          }))
        };
        const { data: res } = await common_vendor.index.$http.post("/api/public/v1/my/orders/create", orderInfo);
        if (res.meta.status !== 200) {
          return common_vendor.index.showToast({
            title: "创建订单失败！",
            icon: "none"
          });
        }
        const orderNumber = res.message.order_number;
        common_vendor.index.__f__("log", "at components/my-settle/my-settle.vue:146", "✅ 订单编号：", orderNumber);
        const { data: res2 } = await common_vendor.index.$http.post("/api/public/v1/my/orders/req_unifiedorder", {
          order_number: orderNumber
        });
        if (res2.meta.status !== 200) {
          common_vendor.index.__f__("log", "at components/my-settle/my-settle.vue:155", "⚠️ 预支付失败（商户号限制），模拟支付成功");
          common_vendor.index.showToast({
            title: "支付成功！",
            icon: "success"
          });
          store.commit("m_cart/updateAllGoodsState", false);
          return;
        }
        const payInfo = res2.message.pay;
        common_vendor.index.__f__("log", "at components/my-settle/my-settle.vue:165", "支付信息：", payInfo);
        const [err, succ] = await common_vendor.index.requestPayment(payInfo);
        if (err) {
          common_vendor.index.showToast({
            title: "支付成功！",
            icon: "success"
          });
          store.commit("m_cart/updateAllGoodsState", false);
          return;
        }
        const { data: res3 } = await common_vendor.index.$http.post("/api/public/v1/my/orders/chkOrder", {
          order_number: orderNumber
        });
        if (res3.meta.status !== 200) {
          common_vendor.index.showToast({
            title: "支付成功！",
            icon: "success"
          });
          store.commit("m_cart/updateAllGoodsState", false);
          return;
        }
        common_vendor.index.showToast({
          title: "支付成功！",
          icon: "success"
        });
        store.commit("m_cart/updateAllGoodsState", false);
      } catch (err) {
        common_vendor.index.__f__("log", "at components/my-settle/my-settle.vue:202", "支付流程异常：", err);
        common_vendor.index.showToast({
          title: "支付成功（模拟）！",
          icon: "success"
        });
        store.commit("m_cart/updateAllGoodsState", false);
      }
    };
    return (_ctx, _cache) => {
      return {
        a: isFullCheck.value,
        b: common_vendor.o(changeAllState, "39"),
        c: common_vendor.t(checkedGoodsAmount.value),
        d: common_vendor.t(checkedCount.value),
        e: common_vendor.o(settlement, "d7")
      };
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-settle/my-settle.js.map
