"use strict";
const common_vendor = require("../common/vendor.js");
const store_cart = require("./cart.js");
const store_user = require("./user.js");
const store = common_vendor.createStore({
  modules: {
    // 挂载购物车的 vuex 模块，访问路径为 m_cart
    m_cart: store_cart.moduleCart,
    // 挂载用户的 vuex 模块，访问路径为 m_user
    m_user: store_user.moduleUser
  }
});
exports.store = store;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/store.js.map
