<template>
	<view class="userLayout bg">
		<view class="user">
			<view class="userInfo">
				<view class="logo">
					<image class="pic" src="/static/logo.png" mode="aspectFit"></image>
				</view>
				<view class="ip">{{ userInfo.IP }}</view>
				<view class="address">来自：{{ userInfo?.address?.city }}</view>
			</view>
			<view class="userList mb-50">
				<view class="userItem" @click="handleView('我的下载', 'download')">
					<view class="left">
						<uni-icons class="icon" type="download-filled" size="20"></uni-icons>
						<text class="text">我的下载</text>
					</view>
					<view class="right">
						<text class="num">{{ userInfo.downloadSize }}</text>
						<uni-icons class="arrow" type="right" size="15" color="#A9A9A9"></uni-icons>
					</view>
				</view>
				<view class="userItem" @click="handleView('我的评分', 'score')">
					<view class="left">
						<uni-icons class="icon" type="star-filled" size="20"></uni-icons>
						<text class="text">我的评分</text>
					</view>
					<view class="right">
						<text class="num">{{ userInfo.scoreSize }}</text>
						<uni-icons class="arrow" type="right" size="15" color="#A9A9A9"></uni-icons>
					</view>
				</view>
				<view class="userItem">
					<view class="left">
						<uni-icons class="icon" type="chatboxes-filled" size="20"></uni-icons>
						<text class="text">联系客服</text>
					</view>
					<view class="right">
						<uni-icons class="arrow" type="right" size="15" color="#A9A9A9"></uni-icons>
					</view>
					<!-- #ifdef MP -->
						<button class="contactBtn" open-type="contact">联系客服</button>
					<!-- #endif -->
					<!-- #ifndef MP -->
						<button class="contactBtn" open-type="contact" @click="contactClick">联系客服</button>
					<!-- #endif -->
				</view>
			</view>
			
			<!-- <view class="userList">
				<view class="userItem">
					<view class="left">
						<uni-icons class="icon" type="notification-filled" size="20"></uni-icons>
						<text class="text">订阅更新</text>
					</view>
					<view class="right">
						<uni-icons class="arrow" type="right" size="15" color="#A9A9A9"></uni-icons>
					</view>
				</view>
				<view class="userItem">
					<view class="left">
						<uni-icons class="icon" type="flag-filled" size="20"></uni-icons>
						<text class="text">常见问题</text>
					</view>
					<view class="right">
						<uni-icons class="arrow" type="right" size="15" color="#A9A9A9"></uni-icons>
					</view>
				</view>
			</view> -->
		</view>
	</view>
</template>

<script setup>
	import { getUserInfo } from '../../utils/request';
	
	const userInfo = ref({})
	const wallList = ref([])
	
	onShow(() => {
		getUserInfo().then((res) => {
			console.log(res)
			userInfo.value = res.data
		})
	})
	
	
	const contactClick = () => {
		uni.makePhoneCall({
			phoneNumber: '123456'
		})
	}
	
	const handleView = (name, type) => {
		uni.navigateTo({
			url: `/pages/classify/classifyList?name=${name}&type=${type}`
		})
	}
</script>

<style lang="scss" scoped>
.user {
	.userInfo {
		text-align: center;
		padding-top: 200rpx;
		margin-bottom: 100rpx;
		.logo {
			width: 160rpx;
			height: 160rpx;
			margin: 0 auto 30rpx;
			.pic {
				width: 100%;
				height: 100%;
				border-radius: 50%;
			}
		}
		.ip {
			font-size: 34rpx;
			color: #000;
			margin-bottom: 20rpx;
		}
		.address {
			font-size: 22rpx;
			color: #aaa;
		}
	}
	.userList {
		margin: 0 30rpx;
		border: 1px solid #eee;
		border-radius: 10rpx;
		box-shadow: 0 0 30rpx rgba(0, 0, 0, 0.05);
		.userItem {
			height: 100rpx;
			border-bottom: 1px solid #eee;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 0 30rpx;
			position: relative;
			
			&:last-child {
				border-bottom: 0;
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
					font-size: 28rpx;
					margin-right: 10rpx;
				}
			}
		}
		.contactBtn {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100rpx;
			opacity: 0;
		}
	}
	.mb-50 {
		margin-bottom: 50rpx;
	}
}
</style>
