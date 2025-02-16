<template>
	<view class="theme-item">
		<view class="box" v-if="!props.more" @click="themeClick">
			<image class="pic" :src="image.picurl" mode="aspectFill"></image>
			<view class="info" v-if="Date.now() - image.updateTime < 60 * 86400000">
				<uni-dateformat :date="image.updateTime" :threshold="[0,60 * 86400000]"></uni-dateformat>更新
				<!-- <uni-dateformat :date="image.updateTime" :threshold="[60000,3600000]"></uni-dateformat> -->
			</view>
			<view class="mask">
				{{ image.name }}
			</view>
		</view>
		<navigator url="/pages/classify/classify" open-type="reLaunch" class="box more-box" v-else>
			<image src="/common/images/more.jpg" mode="aspectFill"></image>
			<view class="mask">
				<uni-icons type="more-filled" size="30" color="#fff"></uni-icons>
				<view class="text">更多</view>
			</view>
		</navigator>
	</view>
</template>

<script setup>
	const props = defineProps({
		more: {
			type: Boolean,
			default: false
		},
		image: {
			type: Object,
			default: () => ({})
		}
	})
	
	const themeClick = () => {
		const { name, _id } = props.image
		uni.navigateTo({
			url: `/pages/classify/classifyList?title=${name}&classid=${_id}`
		})
	}
</script>

<style lang="scss" scoped>

.box {
	width: 220rpx;
	height: 340rpx;
	position: relative;
	background: #fff;
	border-radius: 20rpx;
	overflow: hidden;
	
	.info {
		position: absolute;
		top: 0;
		left: 0;
		width: 110rpx;
		height: 30rpx;
		line-height: 30rpx;
		background-color: rgba(250, 129, 90, 0.7);
		backdrop-filter: blur(20px);
		font-size: 16rpx;
		color: #fff;
		z-index: 10;
		padding-left: 20rpx;
		border-bottom-right-radius: 10rpx;
		&::before {
			position: absolute;
			top: 12rpx;
			left: 8rpx;
			content: '';
			width: 6rpx;
			height: 6rpx;
			background: #fff;
			border-radius: 5rpx;
		}
	}
	
	.pic {
		width: 100%;
		height: 100%;
	}
	
	.mask {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 60rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		backdrop-filter: blur(20px);
		background-color: rgba(0, 0, 0, 0.2);
		color: #fff;
		font-size: 26rpx;
		font-weight: 600;
	}
}
.box.more-box {
	.mask {
		width: 100%;
		height: 100%;
		flex-direction: column;
		background-color: rgba(255, 255, 255, 0.2);
		.text {
			font-size: 30rpx;
		}
	}
}
</style>