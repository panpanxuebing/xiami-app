<template>
	<view class="userItem">
		<view class="left">
			<uni-icons :type="iconType" size="18"></uni-icons>
			<text class="text">{{ title }}</text>
		</view>
		<view class="right">
			<text class="num" v-if="showCount">{{ count }}</text>
			<uni-icons class="arrow" type="right" size="18" color="#A9A9A9"></uni-icons>
		</view>
		<slot></slot>
	</view>
</template>

<script setup>
defineProps({
	iconType: {
		type: String,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	showCount: {
		type: Boolean,
		default: false,
	},
	count: {
		type: Number,
		default: 0
	}
})
</script>

<style lang="scss" scoped>
.userItem {
	height: 100rpx;
	border-bottom: 1px solid #eee;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 30rpx;
	position: relative;
	
	&:last-child {
		border-bottom: none;
	}
	
	.left {
		display: flex;
		align-items: center;
		justify-content: center;
		:deep(.uni-icons) {
			color: $brand-theme-color !important;
		}
		.text {
			color: #666;
			font-size: 28rpx;
			margin-left: 25rpx;
		}
	}
	.right {
		display: flex;
		align-items: center;
		justify-content: center;
		.num {			
			color: #999;
			font-size: 22rpx;
			margin-right: 10rpx;
		}
	}
}
</style>