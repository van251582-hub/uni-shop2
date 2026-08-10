"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_my_goods2 = common_vendor.resolveComponent("my-goods");
  _easycom_my_goods2();
}
const _easycom_my_goods = () => "../../components/my-goods/my-goods.js";
if (!Math) {
  _easycom_my_goods();
}
const _sfc_main = {
  __name: "goods_list",
  setup(__props) {
    const queryObj = common_vendor.ref({
      query: "",
      cid: "",
      pagenum: 1,
      // 恢复为第 1 页
      pagesize: 10
    });
    const goodsList = common_vendor.ref([]);
    const total = common_vendor.ref(0);
    const isloading = common_vendor.ref(false);
    const getGoodsList = async (cb) => {
      isloading.value = true;
      const { data: res } = await common_vendor.index.$http.get("/api/public/v1/goods/search", queryObj.value);
      isloading.value = false;
      cb && cb();
      if (res.meta.status !== 200)
        return common_vendor.index.$showMsg();
      goodsList.value = [...goodsList.value, ...res.message.goods];
      total.value = res.message.total;
    };
    common_vendor.onReachBottom(() => {
      if (queryObj.value.pagenum * queryObj.value.pagesize >= total.value)
        return common_vendor.index.$showMsg("数据加载完毕！");
      if (queryObj.value.pagenum * queryObj.value.pagesize >= total.value) {
        return common_vendor.index.$showMsg("数据加载完毕！");
      }
      if (isloading.value)
        return;
      queryObj.value.pagenum += 1;
      getGoodsList();
    });
    common_vendor.onPullDownRefresh(() => {
      queryObj.value.pagenum = 1;
      total.value = 0;
      isloading.value = false;
      goodsList.value = [];
      getGoodsList(() => common_vendor.index.stopPullDownRefresh());
    });
    const gotoDetail = (goods) => {
      common_vendor.index.navigateTo({
        url: "/subpkg/goods_detail/goods_detail?goods_id=" + goods.goods_id
      });
    };
    common_vendor.onLoad((options) => {
      queryObj.value.query = options.query || "";
      queryObj.value.cid = options.cid || "";
      getGoodsList();
    });
    return (_ctx, _cache) => {
      return {
        a: common_vendor.f(goodsList.value, (goods, i, i0) => {
          return {
            a: "5e0ce810-0-" + i0,
            b: common_vendor.p({
              goods
            }),
            c: i,
            d: common_vendor.o(($event) => gotoDetail(goods), i)
          };
        })
      };
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/subpkg/goods_list/goods_list.js.map
