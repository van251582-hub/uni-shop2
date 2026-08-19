"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_number_box2 = common_vendor.resolveComponent("uni-number-box");
  _easycom_uni_number_box2();
}
const _easycom_uni_number_box = () => "../../uni_modules/uni-number-box/components/uni-number-box/uni-number-box.js";
if (!Math) {
  _easycom_uni_number_box();
}
const defaultPic = "https://img.yzcdn.cn/upload_files/2019/12/16/FqL2B-CfoKPqcz-LCQy82i9iXqCq.png";
const _sfc_main = {
  __name: "my-goods",
  props: {
    goods: {
      type: Object,
      default: () => ({})
    },
    showRadio: {
      type: Boolean,
      default: false
    },
    showNum: {
      type: Boolean,
      default: false
    }
  },
  emits: ["radio-change", "num-change"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const tofixed = (num) => {
      return Number(num).toFixed(2);
    };
    const radioClickHandler = () => {
      emit("radio-change", {
        goods_id: props.goods.goods_id,
        goods_state: !props.goods.goods_state
      });
    };
    const numChangeHandler = (val) => {
      emit("num-change", {
        goods_id: props.goods.goods_id,
        goods_count: +val
      });
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: __props.showRadio
      }, __props.showRadio ? {
        b: __props.goods.goods_state,
        c: common_vendor.o(radioClickHandler, "7b")
      } : {}, {
        d: __props.goods.goods_small_logo || defaultPic,
        e: common_vendor.t(__props.goods.goods_name),
        f: common_vendor.t(tofixed(__props.goods.goods_price)),
        g: __props.showNum
      }, __props.showNum ? {
        h: common_vendor.o(numChangeHandler, "81"),
        i: common_vendor.p({
          min: 1,
          value: __props.goods.goods_count
        })
      } : {});
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-goods/my-goods.js.map
