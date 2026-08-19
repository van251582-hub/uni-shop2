"use strict";
const common_vendor = require("../../common/vendor.js");
const mixins_tabbarBadge = require("../../mixins/tabbar-badge.js");
if (!Array) {
  const _easycom_my_search2 = common_vendor.resolveComponent("my-search");
  _easycom_my_search2();
}
const _easycom_my_search = () => "../../components/my-search/my-search.js";
if (!Math) {
  _easycom_my_search();
}
const _sfc_main = {
  __name: "home",
  setup(__props) {
    mixins_tabbarBadge.useTabBarBadge();
    const swiperList = common_vendor.ref([]);
    const navList = common_vendor.ref([]);
    const floorList = common_vendor.ref([]);
    const getSwiperList = async () => {
      const {
        data: res
      } = await common_vendor.index.$http.get("/api/public/v1/home/swiperdata");
      if (res.meta.status !== 200)
        return common_vendor.index.$showMsg();
      swiperList.value = res.message;
    };
    const getNavList = async () => {
      const {
        data: res
      } = await common_vendor.index.$http.get("/api/public/v1/home/catitems");
      if (res.meta.status !== 200)
        return common_vendor.index.$showMsg();
      navList.value = res.message;
    };
    const navClickHandler = (item) => {
      if (item.name === "分类") {
        common_vendor.index.switchTab({
          url: "/pages/cate/cate"
        });
      }
    };
    const getFloorList = async () => {
      const {
        data: res
      } = await common_vendor.index.$http.get("/api/public/v1/home/floordata");
      if (res.meta.status !== 200)
        return common_vendor.index.$showMsg();
      res.message.forEach((floor) => {
        floor.product_list.forEach((prod) => {
          prod.url = "/subpkg/goods_list/goods_list?" + prod.navigator_url.split("?")[1];
        });
      });
      floorList.value = res.message;
    };
    const gotoSearch = () => {
      common_vendor.index.navigateTo({
        url: "/subpkg/search/search"
      });
    };
    common_vendor.onLoad(() => {
      getSwiperList();
      getNavList();
      getFloorList();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(gotoSearch, "9a"),
        b: common_vendor.f(swiperList.value, (item, i, i0) => {
          return {
            a: item.image_src,
            b: "/subpkg/goods_detail/goods_detail?goods_id=" + item.goods_id,
            c: i
          };
        }),
        c: common_vendor.f(navList.value, (item, i, i0) => {
          return {
            a: item.image_src,
            b: i,
            c: common_vendor.o(($event) => navClickHandler(item), i)
          };
        }),
        d: common_vendor.f(floorList.value, (item, i, i0) => {
          return {
            a: item.floor_title.image_src,
            b: item.product_list[0].image_src,
            c: item.product_list[0].image_width + "rpx",
            d: item.product_list[0].url,
            e: common_vendor.f(item.product_list, (item2, i2, i1) => {
              return common_vendor.e({
                a: i2 !== 0
              }, i2 !== 0 ? {
                b: item2.image_src,
                c: item2.image_width + "rpx",
                d: item2.url
              } : {}, {
                e: i2
              });
            }),
            f: i
          };
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/home/home.js.map
