<template>
	<view class="homeLayout">
		<!-- 导航栏 -->
		<nav-bar></nav-bar>
		<!-- banner -->
		<view class="banner">
			<swiper
				class="swiper"
				:indicator-dots="true"
				:autoplay="true"
				circular
				indicator-color="rgba(255, 255, 255, 0.2 )"
				indicator-active-color="#fff"
			>
				<swiper-item class="swiper-item">
					<image src="/common/images/banner1.jpg" mode="scaleToFill"></image>
				</swiper-item>
				<swiper-item class="swiper-item">
					<image src="/common/images/banner2.jpg" mode="scaleToFill"></image>
				</swiper-item>
				<swiper-item class="swiper-item">
					<image src="/common/images/banner3.jpg" mode="scaleToFill"></image>
				</swiper-item>
			</swiper>
		</view>
		<!-- 通知 -->
		<view class="notice">
			<view class="sound">
				<uni-icons type="sound" size="18" color="#1BAC81"></uni-icons>
				<text>公告</text>
			</view>
			<view class="center">
				<swiper
					:autoplay="true"
					circular
					vertical
				>
					<swiper-item class="swiper-item">
						<text class="text">咸虾米壁纸，版权公告</text>
					</swiper-item>
					<swiper-item>
						<text class="text">欢迎关注咸虾米圈子公众号，获取UP主咸虾米最新动态。</text>
					</swiper-item>
					<swiper-item class="swiper-item">
						<text class="text">常见问题，自行排查</text>
					</swiper-item>
				</swiper>
			</view>
			<uni-icons class="arrow" type="right" size="18" color="#A9A9A9"></uni-icons>
		</view>
		<!-- 每日推荐 -->
		<view class="daily">
			<common-title title="每日推荐">
				<view class="calendar">
					<uni-icons class="icon" type="calendar" size="18" color="#13B27C"></uni-icons>
					<!-- <text>6号</text> -->
					<uni-dateformat :date="Date.now()" format="d号"></uni-dateformat>
				</view>
			</common-title>
			<view class="content">
				<scroll-view class="scroll-view" scroll-x>
					<view class="scroll-view-item" v-for="item in 8" :key="item">
						<image class="pic" src="/common/images/preview1.jpg" mode="aspectFill" :webp="true"></image>
					</view>
				</scroll-view>
			</view>
		</view>
		<view class="theme">
			<common-title title="专题精选">
				<text class="more">More+</text>
			</common-title>
			<view class="content">
				<theme-item v-for="item in 8" :key="item"></theme-item>
				<theme-item :more="true"></theme-item>
				
			</view>
		</view>
	</view>
</template>

<script setup>
	
	// import { ref } from 'vue'
	
	// const bannerImages = ref([])
	
	// uni.request({
	// 	url: 'https://tea.qingnian8.com/api/bizhi/homeBanner',
	// }).then((res) => {
	// 	console.log(res)
	// 	if (res.data.errCode === 0) {
	// 		bannerImages.value = res.data.data;
	// 		console.log(bannerImages.value)
	// 	}
	// })
</script>

<style lang="scss" scoped>
	.banner {
		width: 100%;
		height: 343rpx;
		margin: 30rpx 0;
		// background:
		// 	linear-gradient(to bottom, transparent, #fff 400rpx),
		// 	linear-gradient(to right, #beecd8 20%, #f4e2d8);
		.swiper {
			width: 100%;
			height: 100%;
			border: 1px solid transparent;
			overflow: hidden;
			.swiper-item {
				width: 100%;
				height: 100%;
				padding: 0 30rpx;
			}
			image {
				width: 100%;
				height: 100%;
				border-radius: 20rpx;
			}
		}
	}
	.notice {
		width: 690rpx;
		height: 80rpx;
		margin: 0 auto;
		font-size: 28rpx;
		background: #F9F9F9;
		border-radius: 80rpx;
		display: flex;
		.sound {
			width: 140rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			color: #1BAC81;
			font-weight: 600;
		}
		.center {
			flex: 1;
			swiper {
				// width: 100%;
				height: 100%;
				&-item {
				}
				.text {
					width: 435rpx;
					height: 100%;
					line-height: 80rpx;
					white-space: nowrap;
					text-overflow: ellipsis;
					overflow: hidden;
					margin-left: 45rpx;
					display: inline-block;
				}
			}
		}
		.arrow {
			width: 70rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
	.daily {
		.calendar {
			color: #13B27C;
			font-size: 22rpx;
			display: flex;
			align-items: center;
			.icon {
				margin-right: 5rpx;
			}
		}
		.content {
			width: 100%;
			padding-left: 30rpx;
			
			.scroll-view {
				width: 100%;
				white-space: nowrap;
				margin-right: 15rpx;
				.scroll-view-item {
					width: 200rpx;
					height: 430rpx;
					margin-right: 15rpx;
					display: inline-block;
					.pic {
						width: 100%;
						height: 100%;
						border-radius: 10rpx;
					}
				}
				.scroll-view-item:last-child {
					margin-right: 30rpx;
				}
			}
		}
	}
	.theme {
		.more {
			font-size: 32rpx;
			color: #888;
		}
		.content {
			width: 100%;
			padding: 0 30rpx;
			display: grid;
			gap: 15rpx;
			grid-template-columns: repeat(3, 1fr);
			padding-bottom: 30rpx;
		}
	}
</style>
