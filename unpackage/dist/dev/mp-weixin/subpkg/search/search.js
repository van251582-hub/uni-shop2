"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_search_bar2 = common_vendor.resolveComponent("uni-search-bar");
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  const _easycom_uni_tag2 = common_vendor.resolveComponent("uni-tag");
  (_easycom_uni_search_bar2 + _easycom_uni_icons2 + _easycom_uni_tag2)();
}
const _easycom_uni_search_bar = () => "../../uni_modules/uni-search-bar/components/uni-search-bar/uni-search-bar.js";
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
const _easycom_uni_tag = () => "../../uni_modules/uni-tag/components/uni-tag/uni-tag.js";
if (!Math) {
  (_easycom_uni_search_bar + _easycom_uni_icons + _easycom_uni_tag)();
}
const _sfc_main = {
  __name: "search",
  setup(__props) {
    const timer = common_vendor.ref(null);
    const kw = common_vendor.ref("");
    const searchResults = common_vendor.ref([]);
    const historyList = common_vendor.ref([]);
    const input = (e) => {
      clearTimeout(timer.value);
      timer.value = setTimeout(() => {
        kw.value = e;
        getSearhList();
        common_vendor.index.__f__("log", "at subpkg/search/search.vue:67", kw.value);
      }, 500);
    };
    const getSearhList = async () => {
      if (kw.value.length === 0) {
        searchResults.value = [];
        return;
      }
      const { data: res } = await common_vendor.index.$http.get("/api/public/v1/goods/qsearch", { query: kw.value });
      if (res.meta.status !== 200)
        return common_vendor.index.$showMsg();
      searchResults.value = res.message;
      saveSearchHistory();
    };
    const gotoDetail = (goods_id) => {
      common_vendor.index.navigateTo({
        // 指定详情页面的 URL 地址，并传递 goods_id 参数
        url: "/subpkg/goods_detail/goods_detail?goods_id=" + goods_id
      });
    };
    const saveSearchHistory = () => {
      const set = new Set(historyList.value);
      set.delete(kw.value);
      set.add(kw.value);
      historyList.value = Array.from(set);
      common_vendor.index.setStorageSync("kw", JSON.stringify(historyList.value));
    };
    const histories = common_vendor.computed(() => {
      return [...historyList.value].reverse();
    });
    const cleanHistory = () => {
      historyList.value = [];
      common_vendor.index.setStorageSync("kw", "[]");
    };
    const gotoGoodsList = () => {
      common_vendor.index.navigateTo({
        url: "/subpkg/goods_list/goods_list?query=" + kw
      });
    };
    common_vendor.onLoad(() => {
      historyList.value = JSON.parse(common_vendor.index.getStorageSync("kw") || "[]");
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(input, "a2"),
        b: common_vendor.p({
          radius: 100,
          cancelButton: "none"
        }),
        c: common_vendor.f(searchResults.value, (item, i, i0) => {
          return {
            a: common_vendor.t(item.goods_name),
            b: "0cdf85d8-1-" + i0,
            c: i,
            d: common_vendor.o(($event) => gotoDetail(item.goods_id), i)
          };
        }),
        d: common_vendor.p({
          type: "arrowright",
          size: "16"
        }),
        e: common_vendor.o(cleanHistory, "ee"),
        f: common_vendor.p({
          type: "trash",
          size: "17"
        }),
        g: histories.value.length !== 0
      }, histories.value.length !== 0 ? {
        h: common_vendor.f(histories.value, (item, i, i0) => {
          return {
            a: i,
            b: common_vendor.o(($event) => gotoGoodsList(), i),
            c: "0cdf85d8-3-" + i0,
            d: common_vendor.p({
              text: item
            })
          };
        })
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/subpkg/search/search.js.map
