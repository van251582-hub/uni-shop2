"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "my-address",
  setup(__props) {
    const store = common_vendor.useStore();
    const address = common_vendor.computed(() => store.state.m_user.address);
    const addstr = common_vendor.computed(() => store.getters["m_user/addstr"]);
    const chooseAddress = async () => {
      try {
        const res = await common_vendor.index.chooseAddress();
        if (res.errMsg === "chooseAddress:ok") {
          store.commit("m_user/updateAddress", res);
        }
      } catch (err) {
        common_vendor.index.__f__("log", "at components/my-address/my-address.vue:53", "取消选择或出错：", err);
      }
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: JSON.stringify(address.value) === "{}"
      }, JSON.stringify(address.value) === "{}" ? {
        b: common_vendor.o(chooseAddress, "31")
      } : {
        c: common_vendor.t(address.value.userName),
        d: common_vendor.t(address.value.telNumber),
        e: common_vendor.p({
          type: "arrowright",
          size: "16"
        }),
        f: common_vendor.t(addstr.value),
        g: common_vendor.o(chooseAddress, "d0")
      }, {
        h: common_assets._imports_0$1
      });
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-address/my-address.js.map
