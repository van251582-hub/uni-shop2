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
  __name: "cate",
  setup(__props) {
    mixins_tabbarBadge.useTabBarBadge();
    const wh = common_vendor.ref(0);
    const cateList = common_vendor.ref([]);
    const active = common_vendor.ref(0);
    const cateLevel2 = common_vendor.ref([]);
    const scrollTop = common_vendor.ref(0);
    const getCateList = async () => {
      const {
        data: res
      } = await common_vendor.index.$http.get("/api/public/v1/categories");
      if (res.meta.status !== 200)
        return common_vendor.index.$showMsg();
      cateList.value = res.message;
      cateLevel2.value = res.message[0].children;
      scrollTop.value = scrollTop.value === 0 ? 1 : 0;
    };
    const activeChanged = (i) => {
      active.value = i;
      cateLevel2.value = cateList.value[i].children;
    };
    const gotoGoodsList = (item3) => {
      common_vendor.index.navigateTo({
        url: "/subpkg/goods_list/goods_list?cid=" + item3.cat_id
      });
    };
    const gotoSearch = () => {
      common_vendor.index.navigateTo({
        url: "/subpkg/search/search"
      });
    };
    common_vendor.onLoad(() => {
      const sysInfo = common_vendor.index.getSystemInfoSync();
      wh.value = sysInfo.windowHeight;
      getCateList();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.o(gotoSearch, "e9"),
        b: common_vendor.f(cateList.value, (item, i, i0) => {
          return {
            a: common_vendor.t(item.cat_name),
            b: common_vendor.n(i === active.value ? "active" : ""),
            c: common_vendor.o(($event) => activeChanged(i), i),
            d: i
          };
        }),
        c: wh.value + "px",
        d: common_vendor.f(cateLevel2.value, (item2, i2, i0) => {
          return {
            a: common_vendor.t(item2.cat_name),
            b: common_vendor.f(item2.children, (item3, i3, i1) => {
              return {
                a: item3.cat_icon,
                b: common_vendor.t(item3.cat_name),
                c: i3,
                d: common_vendor.o(($event) => gotoGoodsList(item3), i3)
              };
            }),
            c: i2
          };
        }),
        e: wh.value + "px",
        f: scrollTop.value
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/cate/cate.js.map
