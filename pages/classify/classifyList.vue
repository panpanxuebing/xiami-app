<template>
	<view class="layout">
		<view class="content">
			<view class="box" v-for="(item, index) in wallList" :key="item._id" @click="handleClick(index, item._id)">
				<image class="pic" :src="item.smallPicurl" mode="aspectFill"></image>
			</view>
		</view>
		<view class="more center">
			<uni-load-more :status="status"></uni-load-more>
		</view>
	</view>
</template>

<script setup>
	import { getWallList, getuserWall } from '../../utils/request'
	
	const wallList = ref([])
	const pageSize = ref('12')
	const pageNum = ref(1)
	const status = ref('more')
	const queryParams = {}

	const getData = async () => {
		status.value = 'loading'
		queryParams.pageSize = pageSize.value
		queryParams.pageNum = pageNum.value
		let res;
		if (queryParams.classid) res = await getWallList(queryParams)
		if (queryParams.type) res = await getuserWall(queryParams)
		wallList.value = [...wallList.value, ...res.data]
		if (pageSize.value > res.data.length) {
			status.value = 'nomore'
		} else {
			status.value = 'more'
		}
		uni.setStorageSync('wallList', wallList.value)
	}
	
	const handleClick = (index, id) => {
		uni.navigateTo({
			url: `/pages/classify/classifyDetail?current=${index}&id=${id}`
		})
	}
	
	onLoad((e) => {
		uni.setNavigationBarTitle({
			title: e.name
		})
		if (e.id) {
			queryParams.classid = e.id
		}
		if (e.type) {
			queryParams.type = e.type
		}
		getData()
	})
	
	onReachBottom(() => {
		if (status.value !== 'nomore') {			
			pageNum.value++
			getData()
		}
	})

</script>

<style lang="scss" scoped>
.layout {
	.content {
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
}
</style>
