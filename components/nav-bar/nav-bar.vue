<template>
	<view class="layout">
		<view class="navBar">
			<view class="statusBar" :style="{height: statusBarHeight + 'px'}"></view>
			<view class="titleBar" :style="{height: titleHeight ? titleHeight + 'px' : '96rpx'}">
				<view class="title">
					{{ title }}
				</view>
				<view class="search" @click="seachClick">
						<uni-icons class="icon" type="search" color="#888"></uni-icons>
						<text class="text">搜索</text>
				</view>
			</view>
		</view>
		<view class="fill" :style="{height: fillHeight ? fillHeight + 'px' : '96rpx'}"></view>
	</view>
</template>

<script setup>
import { getStatusBarHeight, getTitleBarHeight, geteBarHeight } from '@/utils/system.js'

defineProps({
	title: {
		type: String,
		default: ''
	}
})

const statusBarHeight = getStatusBarHeight()
const titleHeight = getTitleBarHeight();
const fillHeight = geteBarHeight()

const seachClick = () => {
	uni.navigateTo({
		url: '/pages/search/search'
	})
}
</script>

<style lang="scss" scoped>
.layout {
	.statusBar {}
	.navBar {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 100;
		width: 100%;
		background:
			linear-gradient(to bottom, transparent, #fff 400rpx),
			linear-gradient(to right, #beecd8 20%, #f4e2d8);
		
		.titleBar {
			display: flex;
			align-items: center;
			padding: 0 30rpx;
		}
		.title {
			font-size: 44rpx;
			color: #000;
			font-weight: 700;
		}
		.search {
			width: 220rpx;
			height: 56rpx;
			display: flex;
			align-items: center;
			color: #888;
			border: 1px solid #fff;
			background: rgba(255, 255, 255, 0.4);
			font-size: 28rpx;
			border-radius: 60rpx;
			margin-left: 30rpx;
			
			.icon {
				margin-left: 25rpx;
				font-size: 36rpx !important;
			}
			.text {
				margin-left: 10rpx;
			}
		}
	}
}
</style>