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
    const store = common_vendor.useStore();
    common_vendor.computed(() => store.state.m_cart.cart);
    const total = common_vendor.computed(() => store.getters["m_cart/total"]);
    const goods_info = common_vendor.ref({});
    const options = common_vendor.reactive([
      {
        icon: "shop",
        text: "店铺"
      },
      {
        icon: "cart",
        text: "购物车",
        info: 0
        // 初始默认 0
      }
    ]);
    common_vendor.watch(total, (newVal) => {
      const findResult = options.find((x) => x.text === "购物车");
      if (findResult) {
        findResult.info = newVal;
      }
    }, { immediate: true });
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
      if (e.content.text === "购物车") {
        common_vendor.index.switchTab({
          url: "/pages/cart/cart"
        });
      }
    };
    const buttonClick = (e) => {
      if (e.content.text === "加入购物车") {
        const goods = {
          goods_id: goods_info.value.goods_id,
          goods_name: goods_info.value.goods_name,
          goods_price: goods_info.value.goods_price,
          goods_count: 1,
          goods_small_logo: goods_info.value.goods_small_logo,
          goods_state: true
        };
        store.commit("m_cart/addToCart", goods);
        common_vendor.index.$showMsg("加入购物车成功！");
      }
    };
    common_vendor.onLoad((option) => {
      const goods_id = option.goods_id;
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
        f: common_vendor.t(total.value),
        g: goods_info.value.goods_introduce,
        h: common_vendor.o(onClick, "f2"),
        i: common_vendor.o(buttonClick, "36"),
        j: common_vendor.p({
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
