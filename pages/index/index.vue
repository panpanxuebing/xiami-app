<template>
	<view class="homeLayout bg">
		<!-- 导航栏 -->
		<nav-bar title="推荐"></nav-bar>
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
				<swiper-item class="swiper-item" v-for="item in bannerImages" :key="item._id" @click="bannerClick(item)">
					<image :src="item.picurl" mode="scaleToFill"></image>
				</swiper-item>
			</swiper>
		</view>
		<!-- 通知 -->
		<view class="notice">
			<view class="sound">
				<uni-icons type="sound" size="18"></uni-icons>
				<text>公告</text>
			</view>
			<view class="content">
				<swiper
					:autoplay="true"
					circular
					vertical
				>
					<swiper-item class="swiper-item" v-for="item in noticeList" :key="item._id">
						<text class="text">{{ item.title }}</text>
					</swiper-item>
				</swiper>
			</view>
			<uni-icons class="arrow" type="right" size="18" color="#A9A9A9"></uni-icons>
		</view>
		<!-- 每日推荐 -->
		<view class="daily">
			<common-title title="每日推荐">
				<view class="calendar">
					<uni-icons class="icon" type="calendar" size="18"></uni-icons>
					<!-- <text>6号</text> -->
					<uni-dateformat :date="Date.now()" format="d号"></uni-dateformat>
				</view>
			</common-title>
			<view class="content">
				<scroll-view class="scroll-view" scroll-x>
					<view class="scroll-view-item" v-for="(item, index) in dailyImages" :key="item._id">
						<image class="pic" :src="item.smallPicurl" mode="aspectFill" :webp="true" @click="handleDailyClick(index, item._id)"></image>
					</view>
				</scroll-view>
			</view>
		</view>
		<view class="theme">
			<common-title title="专题精选">
				<navigator url="/pages/classify/classify" open-type="reLaunch">
					<text class="more" @click="handleMore">More+</text>
				</navigator>
			</common-title>
			<view class="content">
				<theme-item v-for="item in classifyImages" :key="item._id" :image="item"></theme-item>
				<theme-item :more="true"></theme-item>
			</view>
		</view>
	</view>
</template>

<script setup>
	import { getBanner, getDaily, getClassify, getNotice } from '../../utils/request.js'
	
	const bannerImages = ref([])
	const dailyImages = ref([])
	const classifyImages = ref([])
	const noticeList = ref([])
	
	const initData = () => {
		getBanner().then((res) => {
			bannerImages.value = res.data
		});
		
		getDaily().then(res => {
			dailyImages.value = res.data
		})
		
		getClassify({
			select: true
		}).then((res) => {
			classifyImages.value = res.data
		})
		
		getNotice({
			select: true
		}).then(res => {
			noticeList.value = res.data
		})
	}
	
	const bannerClick = (item) => {
		if (item.target === 'self') {
			uni.navigateTo({
				url: `/pages/classify/classifyList?${item.url}`
			})
		}
	}
	
	const handleDailyClick = (index, id) => {
		uni.setStorageSync('wallList', dailyImages.value)
		uni.navigateTo({
			url: `/pages/classify/classifyDetail?current=${index}&id=${id}`
		})
	}
	
	initData();
	
	onShareAppMessage(() => {
		return {
			title: '咸虾米壁纸',
			path: '/pages/index/index'
		}
	})
	
	onShareTimeline(() => {
		return {
			title: '咸虾米壁纸',
			// path: '/pages/index/index'
		}
	})
</script>

<style lang="scss" scoped>
	.banner {
		width: 100%;
		height: 343rpx;
		padding: 30rpx 0;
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
		margin: 0 auto 30rpx;
		font-size: 28rpx;
		background: #F9F9F9;
		border-radius: 80rpx;
		display: flex;
		.sound {
			width: 140rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			color: $brand-theme-color;
			font-weight: 600;
			:deep(.uni-icons) {
				color: $brand-theme-color !important;
			}
		}
		.content {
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
					color: #666;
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
		margin-bottom: 30rpx;
		.calendar {
			color: $brand-theme-color;
			font-size: 28rpx;
			display: flex;
			align-items: center;
			:deep(.uni-icons) {
				margin-right: 5rpx;
				color: $brand-theme-color !important;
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
		margin-bottom: 30rpx;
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
