<template>
	<view class="classifyLayout bg">
		<!-- 导航栏 -->
		<nav-bar title="分类"></nav-bar>
		<!-- 内容 -->
		<view class="classify">
			<theme-item v-for="item in classifyImages" :key="item._id" :image="item"></theme-item>
		</view>
	</view>
	<view class="more center">
		<uni-load-more :status="status"></uni-load-more>
	</view>
</template>

<script setup>
	import { getClassify } from '../../utils/request.js'
	
	const classifyImages = ref([])
	const pageSize = ref('12')
	const pageNum = ref('1')
	const status = ref('more')
	
	function getData () {
		getClassify({
			pageSize: pageSize.value,
			pageNum: pageNum.value
		}).then((res) => {
			classifyImages.value = [...classifyImages.value, ...res.data]
			if (classifyImages.value.length >= res.total) {
				status.value = 'nomore'
			} else {
				status.value = 'more'
			}
		}).catch(() => {
			status.value = 'more'
		})
	}
	
	onReachBottom(() => {
		if (status.value !== 'nomore') {			
			pageNum.value++
			getData()
		}
	})
	
	getData()
</script>

<style lang="scss" scoped>
.classify {
	padding: 30rpx;
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 15rpx;
}
</style>
