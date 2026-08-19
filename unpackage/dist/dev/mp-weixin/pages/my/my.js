"use strict";
const mixins_tabbarBadge = require("../../mixins/tabbar-badge.js");
const _sfc_main = {
  __name: "my",
  setup(__props) {
    mixins_tabbarBadge.useTabBarBadge();
    return (_ctx, _cache) => {
      return {};
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/my.js.map
