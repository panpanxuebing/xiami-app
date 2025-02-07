<template>
	<view class="classifyLayout bg">
		<!-- 导航栏 -->
		<nav-bar title="分类"></nav-bar>
		<!-- 内容 -->
		<view class="classify">
			<theme-item v-for="item in 15" :key="item"></theme-item>
		</view>
	</view>
</template>

<script setup>
	
</script>

<style lang="scss" scoped>
.classify {
	padding: 30rpx;
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 15rpx;
}
</style>
