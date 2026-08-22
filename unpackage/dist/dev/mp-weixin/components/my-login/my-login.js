"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "my-login",
  setup(__props) {
    const store = common_vendor.useStore();
    common_vendor.computed(() => store.state.m_user.token);
    const redirectInfo = common_vendor.computed(() => store.state.m_user.redirectInfo);
    const getUserProfile = () => {
      common_vendor.index.getUserProfile({
        desc: "用于完善用户资料",
        success: (res) => {
          common_vendor.index.__f__("log", "at components/my-login/my-login.vue:25", "获取用户信息成功：", res);
          store.commit("m_user/updateUserInfo", res.userInfo);
          getToken(res);
        },
        fail: (err) => {
          common_vendor.index.__f__("log", "at components/my-login/my-login.vue:31", "用户拒绝授权：", err);
          common_vendor.index.showToast({
            title: "您拒绝了授权",
            icon: "none"
          });
        }
      });
    };
    const getToken = async (info) => {
      try {
        const res = await common_vendor.index.login();
        if (res.errMsg !== "login:ok") {
          return common_vendor.index.showToast({
            title: "登录失败！",
            icon: "none"
          });
        }
        const query = {
          code: res.code,
          encryptedData: info.encryptedData,
          iv: info.iv,
          rawData: info.rawData,
          signature: info.signature
        };
        const { data: loginResult } = await common_vendor.index.$http.post("/api/public/v1/users/wxlogin", query);
        if (loginResult.meta.status !== 400)
          return common_vendor.index.$showMsg("登录失败！");
        store.commit("m_user/updateToken", res.code);
        navigateBack();
        common_vendor.index.$showMsg("登录成功");
      } catch (err) {
        common_vendor.index.__f__("log", "at components/my-login/my-login.vue:77", "登录失败：", err);
        common_vendor.index.showToast({
          title: "登录失败，请重试",
          icon: "none"
        });
      }
    };
    const navigateBack = () => {
      if (redirectInfo.value && redirectInfo.value.openType === "switchTab") {
        common_vendor.index.switchTab({
          url: redirectInfo.value.from,
          // 导航完成之后（无论成功还是失败），把 redirectInfo 重置为 null
          complete: () => {
            store.commit("m_user/updateRedirectInfo", null);
          }
        });
      }
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          type: "contact-filled",
          size: "100",
          color: "#AFAFAF"
        }),
        b: common_vendor.o(getUserProfile, "f9")
      };
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-login/my-login.js.map
