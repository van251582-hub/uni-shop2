"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "my-search",
  props: {
    bgcolor: {
      type: String,
      default: "#C00000"
    },
    radius: {
      type: Number,
      default: 18
    }
  },
  emits: ["click"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    const wh = common_vendor.ref(0);
    common_vendor.onLoad(() => {
      const sysInfo = common_vendor.index.getSystemInfoSync();
      wh.value = sysInfo.windowHeight - 50;
    });
    const searchBoxHandler = () => {
      emit("click");
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          type: "search",
          size: "17"
        }),
        b: __props.radius + "px",
        c: __props.bgcolor,
        d: common_vendor.o(searchBoxHandler, "74")
      };
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-search/my-search.js.map
