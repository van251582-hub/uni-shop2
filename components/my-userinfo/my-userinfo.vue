<template>
  <view class="my-userinfo-container">
    <!-- 头像昵称区域 -->
    <view class="top-box">
      <!-- ✅ 使用 open-type="chooseAvatar" 让用户选择头像 -->
      <button 
        class="avatar-wrapper" 
        open-type="chooseAvatar" 
        @chooseavatar="onChooseAvatar"
      >
        <image :src="userinfo.avatarUrl || defaultAvatar" class="avatar"></image>
      </button>
      
      <!-- ✅ 使用 type="nickname" 让用户填写昵称 -->
      <input 
        type="nickname" 
        class="nickname-input" 
        :value="userinfo.nickName"
        placeholder="请输入昵称"
        @blur="onInputNickname"
      />
    </view>
	
	<!-- 面板的列表区域 -->
	<view class="panel-list">
	  <!-- 第一个面板 -->
	  <view class="panel">
	    <!-- panel 的主体区域 -->
	    <view class="panel-body">
	      <!-- panel 的 item 项 -->
	      <view class="panel-item">
	        <text>8</text>
	        <text>收藏的店铺</text>
	      </view>
	      <view class="panel-item">
	        <text>14</text>
	        <text>收藏的商品</text>
	      </view>
	      <view class="panel-item">
	        <text>18</text>
	        <text>关注的商品</text>
	      </view>
	      <view class="panel-item">
	        <text>84</text>
	        <text>足迹</text>
	      </view>
	    </view>
	  </view>
	  
	
	  <!-- 第二个面板 -->
	  <view class="panel">
	    <!-- 面板的标题 -->
	    <view class="panel-title">我的订单</view>
	    <!-- 面板的主体 -->
	    <view class="panel-body">
	      <!-- 面板主体中的 item 项 -->
	      <view class="panel-item">
	        <image src="/static/my-icons/icon1.png" class="icon"></image>
	        <text>待付款</text>
	      </view>
	      <view class="panel-item">
	        <image src="/static/my-icons/icon2.png" class="icon"></image>
	        <text>待收货</text>
	      </view>
	      <view class="panel-item">
	        <image src="/static/my-icons/icon3.png" class="icon"></image>
	        <text>退款/退货</text>
	      </view>
	      <view class="panel-item">
	        <image src="/static/my-icons/icon4.png" class="icon"></image>
	        <text>全部订单</text>
	      </view>
	    </view>
	  </view>
	  
	
	  <!-- 第三个面板 -->
	  <view class="panel">
	    <view class="panel-list-item">
	      <text>收货地址</text>
	      <uni-icons type="arrowright" size="15"></uni-icons>
	    </view>
	    <view class="panel-list-item">
	      <text>联系客服</text>
	      <uni-icons type="arrowright" size="15"></uni-icons>
	    </view>
	    <view class="panel-list-item"  @click="logout">
	      <text>退出登录</text>
	      <uni-icons type="arrowright" size="15"></uni-icons>
	    </view>
	  </view>
	  
	  
	  
	  
	  
	</view>
	
	
  </view>
</template>

<script setup>
import { useStore } from 'vuex'
import { computed } from 'vue'

const store = useStore()
const userinfo = computed(() => store.state.m_user.userinfo)

const defaultAvatar = 'https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132'

// 选择头像
const onChooseAvatar = (e) => {
  const { avatarUrl } = e.detail
  const updatedUserInfo = {
    ...userinfo.value,
    avatarUrl: avatarUrl
  }
  store.commit('m_user/updateUserInfo', updatedUserInfo)
  uni.showToast({
    title: '头像更新成功',
    icon: 'success'
  })
}

// 输入昵称
const onInputNickname = (e) => {
  const nickName = e.detail.value
  if (nickName) {
    const updatedUserInfo = {
      ...userinfo.value,
      nickName: nickName
    }
    store.commit('m_user/updateUserInfo', updatedUserInfo)
  }
}

const logout = async () => {
  try {
    const res = await uni.showModal({
      title: '提示',
      content: '确认退出登录吗？'
    })
    
    // ✅ 在 try 中判断 confirm
    if (res && res.confirm) {
      store.commit('m_user/updateUserInfo', {})
      store.commit('m_user/updateToken', '')
      store.commit('m_user/updateAddress', {})
      
      uni.showToast({
        title: '已退出登录',
        icon: 'success'
      })
    }
  } catch (err) {
    // 如果 showModal 本身出错才进这里
    console.log('退出登录出错：', err)
    uni.showToast({
      title: '操作失败',
      icon: 'none'
    })
  }
}




</script>

<style lang="scss">
.my-userinfo-container {
  height: 100%;
  background-color: #f4f4f4;

  .top-box {
    height: 400rpx;
    background-color: #c00000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .avatar-wrapper {
      background: transparent;
      border: none;
      padding: 0;
      margin: 0;
      line-height: 0;
      
      &::after {
        border: none;
      }
    }

    .avatar {
      display: block;
      width: 90px;
      height: 90px;
      border-radius: 45px;
      border: 2px solid white;
      box-shadow: 0 1px 5px black;
    }

    .nickname-input {
      color: white;
      font-weight: bold;
      font-size: 16px;
      margin-top: 10px;
      text-align: center;
      background: transparent;
      border: none;
      outline: none;
      
      &::placeholder {
        color: rgba(255, 255, 255, 0.7);
      }
    }
  }
}

	.panel-list {
	  padding: 0 10px;
	  position: relative;
	  top: -10px;
	
	  .panel {
	    background-color: white;
	    border-radius: 3px;
	    margin-bottom: 8px;
	
	    .panel-title {
	      line-height: 45px;
	      padding-left: 10px;
	      font-size: 15px;
	      border-bottom: 1px solid #f4f4f4;
	    }
	
	    .panel-body {
	      display: flex;
	      justify-content: space-around;
	
	      .panel-item {
	        display: flex;
	        flex-direction: column;
	        align-items: center;
	        justify-content: space-around;
	        font-size: 13px;
	        padding: 10px 0;
	
	        .icon {
	          width: 35px;
	          height: 35px;
	        }
	      }
	    }
	  }
	}

	.panel-list-item {
	  height: 45px;
	  display: flex;
	  justify-content: space-between;
	  align-items: center;
	  font-size: 15px;
	  padding: 0 10px;
	}



</style>