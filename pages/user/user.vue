<template>
	<view class="userLayout bg">
		<view class="user">
			<view class="userInfo">
				<view class="logo">
					<image class="pic" src="/static/logo.png" mode="aspectFit"></image>
				</view>
				<view class="ip">119.163.181.226</view>
				<view class="address">来自：山东</view>
			</view>
			<view class="userList mb-50">
				<user-item iconType="download-filled" title="我的下载" :count="0" showCount></user-item>
				<user-item iconType="star-filled" title="我的评分" :count="0" showCount></user-item>
				<user-item iconType="chatboxes-filled" title="联系客服">
					<!-- #ifdef MP -->
						<button class="contactBtn" open-type="contact">联系客服</button>
					<!-- #endif -->
					<!-- #ifndef MP -->
						<button class="contactBtn" open-type="contact" @click="contactClick">联系客服</button>
					<!-- #endif -->
				</user-item>
			</view>
			
			<view class="userList">
				<user-item iconType="notification-filled" title="订阅更新"></user-item>
				<user-item iconType="flag-filled" title="常见问题"></user-item>
			</view>
		</view>
	</view>
</template>

<script setup>
	const contactClick = () => {
		uni.makePhoneCall({
			phoneNumber: '123456'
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
