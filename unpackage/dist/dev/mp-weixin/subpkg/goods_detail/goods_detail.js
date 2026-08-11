"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_goods_nav2 = common_vendor.resolveComponent("uni-goods-nav");
  (_easycom_uni_icons2 + _easycom_uni_goods_nav2)();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_goods_nav = () => "../../uni_modules/uni-goods-nav/components/uni-goods-nav/uni-goods-nav.js";
if (!Math) {
  (_easycom_uni_icons + _easycom_uni_goods_nav)();
}
const _sfc_main = {
  __name: "goods_detail",
  setup(__props) {
    const goods_info = common_vendor.ref({});
    const options = common_vendor.reactive([
      {
        icon: "shop",
        text: "店铺"
      },
      {
        icon: "cart",
        text: "购物车",
        info: 2
      }
    ]);
    const buttonGroup = common_vendor.reactive([
      {
        text: "加入购物车",
        backgroundColor: "#ff0000",
        color: "#fff"
      },
      {
        text: "立即购买",
        backgroundColor: "#ffa200",
        color: "#fff"
      }
    ]);
    const getGoodsDetail = async (goods_id) => {
      const { data: res } = await common_vendor.index.$http.get("/api/public/v1/goods/detail", { goods_id });
      if (res.meta.status !== 200)
        return common_vendor.index.$showMsg();
      res.message.goods_introduce = res.message.goods_introduce.replace(/<img /g, '<img style="display:block;" ').replace(/webp/g, "jpg");
      goods_info.value = res.message;
    };
    const preview = (i) => {
      common_vendor.index.previewImage({
        current: i,
        urls: goods_info.value.pics.map((x) => x.pics_big)
      });
    };
    const onClick = (e) => {
      const text = e.content.text;
      if (text === "购物车") {
        common_vendor.index.switchTab({
          url: "/pages/cart/cart"
        });
      }
    };
    common_vendor.onLoad((options2) => {
      const goods_id = options2.goods_id;
      getGoodsDetail(goods_id);
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: goods_info.value.goods_name
      }, goods_info.value.goods_name ? {
        b: common_vendor.f(goods_info.value.pics, (item, i, i0) => {
          return {
            a: item.pics_big,
            b: common_vendor.o(($event) => preview(i), i),
            c: i
          };
        }),
        c: common_vendor.t(goods_info.value.goods_price),
        d: common_vendor.t(goods_info.value.goods_name),
        e: common_vendor.p({
          type: "star",
          size: "18",
          color: "gray"
        }),
        f: goods_info.value.goods_introduce,
        g: common_vendor.o(onClick, "f8"),
        h: common_vendor.o(_ctx.buttonClick, "10"),
        i: common_vendor.p({
          fill: true,
          options,
          buttonGroup
        })
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/subpkg/goods_detail/goods_detail.js.map
