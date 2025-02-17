<template>
	<view class="layout">
		<view class="search-wrap">
			<uni-search-bar class="search-bar" v-model.trim="searchValue" @confirm="handleSearch" @cancel="handleCancel" focus></uni-search-bar>
			<view v-if="!wallList.length">
				<view class="search-w latest-search" v-if="historyWords.length">
					<view class="title">
						<text class="text">最近搜索</text>
						<uni-icons class="icon" type="trash" size="24" color="#333" @click="clearSearch"></uni-icons>
					</view>
					<view class="search-word">
						<view class="word-item" v-for="word in historyWords" :key="word" @click="handleSelect(word)">{{ word }}</view>
					</view>
				</view>
				<view class="search-w hot-search">
					<view class="title">热门搜索</view>
					<view class="search-word">
						<view class="word-item" v-for="word in hotWords" :key="word" @click="handleSelect(word)">{{ word }}</view>
					</view>
				</view>
			</view>
		</view>
		<view class="wallWrap" v-if="onSearch">
			<template v-if="wallList.length">
				<view class="wallList">
					<view class="box" v-for="(item, index) in wallList" :key="item._id" @click="handleImageClick(index, item._id)">
						<image class="pic" :src="item.smallPicurl" mode="aspectFill"></image>
					</view>
				</view>
				<view class="more center">
					<uni-load-more :status="status"></uni-load-more>
				</view>
			</template>
			<view class="empty" v-else-if="status !== 'loading'">
				没有搜索结果
			</view>
		</view>
	</view>
</template>

<script setup>
	import { onMounted } from 'vue'
	import { searchWall } from '../../utils/request.js'
	
	const searchValue = ref('')
	const historyWords = ref([])
	const hotWords = ['美女', '帅哥', '宠物', '卡通']
	const wallList = ref([])
	const status = ref('loading')
	const pageSize = ref(12)
	const pageNum = ref(1)
	const onSearch = ref(false)
	
	historyWords.value = uni.getStorageSync('wallSearchWords') || []
	
	const handleSearch = () => {
		if (searchValue.value) {
			onSearch.value = true
			pageNum.value = 1
			historyWords.value =  [...new Set([searchValue.value ,...historyWords.value])]
			uni.setStorageSync('wallSearchWords', historyWords.value)
			searchData()
		}
	}
	
	const handleCancel = () => {
		onSearch.value = false
		searchValue.value = ''
		if (wallList.value.length) {
			wallList.value = []
		}
	}
	
	const handleSelect = (word) => {
		searchValue.value = word
		handleSearch()
	}
	
	const clearSearch = () => {
		uni.showModal({
			title: '是否删除历史搜索',
			success: (res) => {
				if (res.confirm) {
					uni.removeStorageSync('wallSearchWords')
					historyWords.value = []
				}
			},
		})
	}
	
	const searchData = async (firstCommit = true) => {
		status.value = 'loading'
		uni.showNavigationBarLoading()
		const res = await searchWall({
			pageSize: pageSize.value,
			pageNum: pageNum.value,
			keyword: searchValue.value,
		})
		wallList.value = firstCommit ? res.data : [...wallList.value, ...res.data]
		uni.hideNavigationBarLoading()
		if (pageSize.value > res.data.length) {
			status.value = 'nomore'
		} else {
			status.value = 'more'
		}
		uni.setStorageSync('wallList', wallList.value)
	}
	
	const handleImageClick = (index, id) => {
		uni.navigateTo({
			url: `/pages/classify/classifyDetail?current=${index}&id=${id}`
		})
	}
	
	onReachBottom(() => {
		if (status.value !== 'nomore') {			
			pageNum.value++
			searchData(false)
		}
	})
</script>

<style lang="scss" scoped>
.search-wrap {
	padding: 30rpx;
}
:deep(.uni-searchbar) {
	padding: 0 !important;
	// margin-bottom: 30rpx;
}
.search-w {
	.title {
		display: flex;
		justify-content: space-between;
		font-size: 30rpx;
		color: #888;
		margin: 30rpx 0;
	}
	.search-word {
		margin-bottom: 30rpx;
		.word-item {
			display: inline-block;
			font-size: 28rpx;
			color: #222;
			background-color: #efefef;
			padding: 15rpx 30rpx;
			margin-right: 20rpx;
			margin-bottom: 20rpx;
			border-radius: 60rpx;
			
		}
	}
}
.wallList {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 5rpx;
	padding: 5rpx 5rpx 30rpx 5rpx;
	.box {
		height: 540rpx;
		.pic {
			width: 100%;
			height: 100%;
		}
	}
}
.more {
	width: 100%;
	padding-bottom: 30rpx;
}
.empty {
	margin-top: 100rpx;
	text-align: center;
	color: #aaa;
	font-size: 24rpx;
}
</style>
