<template>
	<view class="title">
		<view class="left">
			{{ props.title }}
		</view>
		<view class="right">
			<slot></slot>
		</view>
	</view>
</template>

<script setup>
	const props = defineProps({
		title: {
			type: String
		}
	})
</script>

<style lang="scss" scoped>
.title {
	width: 100%;
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 30rpx;
	.left {
		font-size: 40rpx;
		// font-weight: 600;
		font-size: #000;
	}
}
</style>