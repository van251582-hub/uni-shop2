"use strict";
const common_vendor = require("../common/vendor.js");
const moduleCart = {
  // 1. 为当前模块开启命名空间
  namespaced: true,
  // 2. 模块的 state 数据
  state: () => ({
    // 购物车的数组，每个商品包含：
    // { goods_id, goods_name, goods_price, goods_count, goods_small_logo, goods_state }
    cart: JSON.parse(common_vendor.index.getStorageSync("cart") || "[]")
  }),
  // 3. 模块的 mutations 方法
  mutations: {
    // 加入购物车功能
    addToCart(state, goods) {
      const findResult = state.cart.find((x) => x.goods_id === goods.goods_id);
      if (!findResult) {
        state.cart.push(goods);
      } else {
        findResult.goods_count++;
      }
      this.commit("m_cart/saveToStorage");
    },
    // 将购物车数据本地持久化存储
    saveToStorage(state) {
      common_vendor.index.setStorageSync("cart", JSON.stringify(state.cart));
    },
    // 更新购物车中商品的勾选状态
    updateGoodsState(state, goods) {
      const findResult = state.cart.find((x) => x.goods_id === goods.goods_id);
      if (findResult) {
        findResult.goods_state = goods.goods_state;
        this.commit("m_cart/saveToStorage");
      }
    },
    // 更新购物车中商品的数量
    updateGoodsCount(state, goods) {
      const findResult = state.cart.find((x) => x.goods_id === goods.goods_id);
      if (findResult) {
        findResult.goods_count = goods.goods_count;
        this.commit("m_cart/saveToStorage");
      }
    },
    // 根据 Id 从购物车中删除对应的商品信息
    removeGoodsById(state, goods_id) {
      state.cart = state.cart.filter((x) => x.goods_id !== goods_id);
      this.commit("m_cart/saveToStorage");
    },
    // 更新所有商品的勾选状态
    updateAllGoodsState(state, newState) {
      state.cart = state.cart.map((item) => ({
        ...item,
        goods_state: newState
      }));
      this.commit("m_cart/saveToStorage");
    }
  },
  // 4. 模块的 getters 属性
  getters: {
    // 统计购物车中商品的总数量
    total(state) {
      return state.cart.reduce((sum, item) => sum += item.goods_count, 0);
    },
    checkedCount(state) {
      return state.cart.filter((x) => x.goods_state).reduce((total, item) => total += item.goods_count, 0);
    },
    // 已勾选的商品的总价
    checkedGoodsAmount(state) {
      return state.cart.filter((x) => x.goods_state).reduce((total, item) => total += item.goods_count * item.goods_price, 0).toFixed(2);
    }
  }
};
exports.moduleCart = moduleCart;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/cart.js.map
