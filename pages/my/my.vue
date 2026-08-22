<template>
  <view class="my-container">

    <!-- 用户未登录时，显示登录组件 -->
    <my-login v-if="!token"></my-login>

    <!-- 用户登录后，显示用户信息组件 -->
    <my-userinfo v-else></my-userinfo>

  </view>
</template>

<script setup>
	import { useTabBarBadge } from '@/mixins/tabbar-badge.js'
	import { ref, computed, watch } from 'vue'
	import { useStore } from 'vuex'
	
	const store = useStore()
	const token = computed(() => store.state.m_user.token )
	
	
	useTabBarBadge()
</script>

<style lang="scss">
	page,
	.my-container {
	  height: 100%;
	}
</style>