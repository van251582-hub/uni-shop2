"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const defaultAvatar = "https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132";
const _sfc_main = {
  __name: "my-userinfo",
  setup(__props) {
    const store = common_vendor.useStore();
    const userinfo = common_vendor.computed(() => store.state.m_user.userinfo);
    const onChooseAvatar = (e) => {
      const { avatarUrl } = e.detail;
      const updatedUserInfo = {
        ...userinfo.value,
        avatarUrl
      };
      store.commit("m_user/updateUserInfo", updatedUserInfo);
      common_vendor.index.showToast({
        title: "头像更新成功",
        icon: "success"
      });
    };
    const onInputNickname = (e) => {
      const nickName = e.detail.value;
      if (nickName) {
        const updatedUserInfo = {
          ...userinfo.value,
          nickName
        };
        store.commit("m_user/updateUserInfo", updatedUserInfo);
      }
    };
    const logout = async () => {
      try {
        const res = await common_vendor.index.showModal({
          title: "提示",
          content: "确认退出登录吗？"
        });
        if (res && res.confirm) {
          store.commit("m_user/updateUserInfo", {});
          store.commit("m_user/updateToken", "");
          store.commit("m_user/updateAddress", {});
          common_vendor.index.showToast({
            title: "已退出登录",
            icon: "success"
          });
        }
      } catch (err) {
        common_vendor.index.__f__("log", "at components/my-userinfo/my-userinfo.vue:159", "退出登录出错：", err);
        common_vendor.index.showToast({
          title: "操作失败",
          icon: "none"
        });
      }
    };
    return (_ctx, _cache) => {
      return {
        a: userinfo.value.avatarUrl || defaultAvatar,
        b: common_vendor.o(onChooseAvatar, "51"),
        c: userinfo.value.nickName,
        d: common_vendor.o(onInputNickname, "6f"),
        e: common_assets._imports_0$2,
        f: common_assets._imports_1,
        g: common_assets._imports_2,
        h: common_assets._imports_3,
        i: common_vendor.p({
          type: "arrowright",
          size: "15"
        }),
        j: common_vendor.p({
          type: "arrowright",
          size: "15"
        }),
        k: common_vendor.p({
          type: "arrowright",
          size: "15"
        }),
        l: common_vendor.o(logout, "9c")
      };
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/my-userinfo/my-userinfo.js.map
