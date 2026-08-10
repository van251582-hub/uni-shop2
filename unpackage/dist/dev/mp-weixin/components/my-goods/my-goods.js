"use strict";
const common_vendor = require("../../common/vendor.js");
const defaultPic = "https://img.yzcdn.cn/upload_files/2019/12/16/FqL2B-CfoKPqcz-LCQy82i9iXqCq.png";
const _sfc_main = {
  __name: "my-goods",
  props: {
    goods: {
      type: Object,
      default: () => ({})
    }
  },
  setup(__props) {
    const tofixed = (num) => {
      return Number(num).toFixed(2);
    };
    return (_ctx, _cache) => {
      return {
        a: __props.goods.goods_small_logo || defaultPic,
        b: common_vendor.t(__props.goods.goods_name),
        c: common_vendor.t(tofixed(__props.goods.goods_price))
      };
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-goods/my-goods.js.map
