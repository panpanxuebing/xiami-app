<template>
	<view class="layout" v-if="details">
		<swiper class="swiper" :current="current" @change="handleChange" circular>
			<swiper-item v-for="(item, index) in wallList" :key="item._id" @click="showView = !showView">
				<view class="swiper-item">
					<image v-if="readImgs.includes(index)" class="pic" :src="item.picUrl" mode="aspectFill"></image>
				</view>
			</swiper-item>
		</swiper>
		<view class="viewBox" v-show="showView">
			<view class="back" @click="handleBack">
				<uni-icons type="left" size="20" color="#fff"></uni-icons>
			</view>
			<view class="top-bar">						
				<view class="count">
					{{ current + 1 }} / {{ wallList.length }}
				</view>
				<view class="time">
					<uni-dateformat :date="Date.now()" format="hh:mm"></uni-dateformat>
				</view>
				<view class="date">
					<uni-dateformat :date="Date.now()" format="MM月dd日"></uni-dateformat>
				</view>
			</view>
			<view class="foot-bar">
				<view class="foot-box">
					<view class="item info" @click="openPop('info')">
						<uni-icons type="info" size="24"></uni-icons>
						<text class="text">信息</text>
					</view>
					<view class="item score" @click="openPop('score')">
						<uni-icons type="star" size="24"></uni-icons>
						<text class="text">{{ details?.score }}分</text>
					</view>
					<view class="item download" @click="download">
						<uni-icons type="download" size="22"></uni-icons>
						<text class="text">下载</text>
					</view>
				</view>
			</view>
		</view>
		<uni-popup ref="popRef" type="bottom" :border-radius="showType === 'info' ? '20rpx 20rpx 0 0' : '20rpx'" background-color="#fff">
			<view class="pop-view" :class="showType === 'info' ? 'info-pop' : 'score-pop'">
				<view class="main-title">
					{{ showType === 'score' && userScored ? '已经评分过了~' : '壁纸信息' }}
					<uni-icons class="close-btn" type="closeempty" size="20" color="#aaa"  @click="closePop"></uni-icons>
				</view>
				<view class="content" v-if="showType === 'info'">
					<view class="item">
						<view class="title">壁纸ID:</view>
						<view class="detail">{{ details?.classid }}</view>
					</view>
					<view class="item">
						<view class="title">发布者:</view>
						<view class="detail">{{ details?.nickname }}</view>
					</view>
					<view class="item">
						<view class="title">评分:</view>
						<view class="detail rate">
							<uni-rate :value="details.score" size="18" readonly />
							<text class="text">{{ details?.score }}分</text>
						</view>
					</view>
					<view class="item">
						<view class="title">摘要:</view>
						<view class="detail">{{ details.description }}</view>
					</view>
					<view class="item">
						<view class="title">标签:</view>
						<view class="detail" v-for="tab in details.tabs" :key="tab">
							<view class="tag">{{ tab }}</view>
						</view>
					</view>
					<view class="declare">
						声明：本图片来用户投稿，非商业使用，用于免费学习交流，如侵犯了您的权益，您可以拷贝壁纸 ID 举报至平台，邮箱 513894357@qq.com，管理将删除侵权壁纸，维护您的权益。
					</view>
				</view>
				<view class="content" v-else>
					<view class="rate center">
						<uni-rate v-model="userScore" size="30" allowHalf :readonly="userScored" />
						<text class="text">{{ userScore }}分</text>
					</view>
					<button type="default" plain size="mini" :disabled="!userScore || userScored" @click="handleScore">确认评分</button>
					<button type="default"></button>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
import { computed, onMounted, warn } from 'vue'
import { getWallDetail, setScore, downloadWall } from '../../utils/request'

const current = ref(0)
const popRef = ref(null)
const showType = ref('')
const userScore = ref(0)
const wallList = ref([])
const details = computed(() => wallList.value[current.value])
const userScored = computed(() => details.value.userScore)
const showView = ref(true)
const readImgs = computed(() => {
	const len = wallList.value.length
	const values = [
		current.value === 0 ? len - 1 : current.value - 1,
		current.value,
		current.value >= len - 1 ? 0 : current.value + 1
	]
	return [...new Set(values)]
})

const data = uni.getStorageSync('wallList') || []
wallList.value = data.map((v) => {
	return {
		...v,
		picUrl: v.smallPicurl.replace(/_small.webp$/g, '.jpg')
	}
})

onLoad((e) => {
	current.value = +e.current
})

const handleChange = (e) => {
	current.value = e.detail.current
}

const handleBack = () => {
	uni.navigateBack({
		fail: () => {
			uni.reLaunch({
				url: '/pages/index/index'
			})
		}
	})
}

const openPop = (type) => {
	showType.value = type
	popRef.value.open(type === 'info' ? 'bottom' : 'center')
	if (type === 'score') {
		userScore.value = details.value.userScore || 0 
	}
}

const closePop = () => {
	popRef.value.close()
}

const handleScore = () => {
	setScore({
		classid: details.value.classid,
		wallId: details.value._id,
		userScore: userScore.value
	}).then((res) => {
		uni.showToast({
			title: '评分成功',
			icon: 'none'
		})
		wallList.value[current.value].userScore = userScore.value
		setStorageSync('wallList', wallList.value)
		closePop()
	}).catch(() => {
		closePop()
	})
}

const download = async () => {
	// #ifdef H5
		uni.showToast({
			title: '请长按保存壁纸',
			icon: 'none'
		});
	// #endif

	// #ifndef H5
		try {
			const { classid, _id, picUrl } = details.value
			uni.showLoading({
				title: '下载中...',
				mask: true
			});
			await downloadWall({
				classid: classid,
				wallId: _id,
			})
			uni.getImageInfo({
				src: picUrl,
				success: (Image) => {
					uni.saveImageToPhotosAlbum({
						filePath: Image.path,
						success: () => {
							uni.hideLoading()
							uni.showToast({
								title: '保存成功，可去相册中查看',
								icon: 'none',
							})
						},
						fail: (err) => {
							uni.hideLoading()
							if (err.errMsg == 'saveImageToPhotosAlbum:fail cancel') {
								uni.showToast({
									title: '保存失败，请重新点击下载',
									icon: "none"
								})
							}
							if (err.errMsg === "saveImageToPhotosAlbum:fail auth deny") {
								uni.showModal({
									title: '提示',
									content: '需要您授权保存相册',
									showCancel: false,
									success: () => {
										uni.openSetting({
											success: (setting) => {
												if (setting.authSetting['scope.writePhotosAlbum']) {
													uni.showToast({
														title: '授权成功',
														icon: 'none',
													})
												} else {
													uni.showToast({
														title: '授权失败',
														icon: 'none',
													})
												}
											},
										})
									}
								})
							}
						}
					});
				},
			})
		} catch(err) {
			console.log(err)
			uni.hideLoading()
		}
	// #endif
}
</script>

<style lang="scss" scoped>
.layout {
	position: relative;
}
.swiper {
	width: 100%;
	height: 100vh;
	.swiper-item {
		width: 100%;
		height: 100%;		
		.pic {
			width: 100%;
			height: 100%;
		}
	}
}
.back {
	position: absolute;
	top: 90rpx;
	left: 30rpx;
	z-index: 10;
	width: 70rpx;
	height: 70rpx;
	border-radius: 50%;
	line-height: 70rpx;
	text-align: center;
	background: rgba(0, 0, 0, 0.45);
	backdrop-filter: blur(10rpx);
	border: 1rpx solid rgba(255, 255, 255, 0.3);
}
.top-bar {
	width: 100%;
	position: absolute;
	top: 160rpx;
	z-index: 10;
	color: #fff;
	text-align: center;
	.count {
		width: fit-content;
		height: 40rpx;
		line-height: 40rpx;
		background: rgba(0, 0, 0, 0.4);
		backdrop-filter: blur(10rpx);
		border-radius: 40rpx;
		font-size: 28rpx;
		margin: 0 auto 10rpx;
		padding: 0 20rpx;
	}
	.time {
		font-size: 140rpx;
		font-weight: 100;
	}
	.date {
		font-size: 36rpx;
		margin-top: -20rpx;
	}
}
.foot-bar {
	width: 100%;
	position: absolute;
	bottom: 150rpx;
	z-index: 10;
	.foot-box {
		width: 490rpx;
		height: 120rpx;
		border-radius: 120rpx;
		background: rgba(255, 255, 255, 0.95);
		margin: 0 auto;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		backdrop-filter: blur(10rpx);
		box-shadow: 1px 1px 13px rgba(0, 0, 0, 0.1);
		.item {
			display: flex;
			justify-content: center;
			align-items: center;
			flex-direction: column;
			.text {
				margin-top: 5rpx;
				color: #666;
				font-size: 26rpx;
			}
		}
	}
}
.pop-view {
	width: 100%;
	color: #aaa;
	&.info-pop {
		padding: 30rpx 30rpx 50rpx;
	}
	&.score-pop {
		padding: 30rpx 40rpx;
		width: 70vw;
		.content {
			text-align: center;
		}
		.rate {
			margin-bottom: 30rpx;
		}
	}
	.main-title {
		font-size: 24rpx;
		margin-bottom: 30rpx;
		text-align: center;
		.close-btn {
			float: right;
		}
	}
	.item {
		font-size: 28rpx;
		margin-bottom: 30rpx;
		display: flex;
		.title {
			width: 120rpx;
			text-align: right;
			flex-shrink: 0;
		}
		.detail {
			color: #000;
			margin-left: 10rpx;
			display: flex;
			.tag {
				padding: 5rpx 10rpx;
				font-size: 22rpx;
				border-radius: 22rpx;
				border: 1px solid $brand-theme-color;
				color: $brand-theme-color;
				margin-right: 10rpx;
			}
		}
	}
	.rate {
		display: flex;
		.text {
			color: rgb(255, 202, 62);
			line-height: 44rpx;
			margin-left: 10rpx;
		}
	}
	.declare {
		padding: 10rpx;
		font-size: 24rpx;
		line-height: 40rpx;
		color: #666;
		background-color: #eee;
		border-radius: 20rpx 10rpx;
	}
}
</style>
