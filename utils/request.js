const ACCESS_KEY = 'abcd@9538'
const BASE_URL = 'https://tea.qingnian8.com/api/bizhi'

const request = (options = {}) => {
	return new Promise((resolve, reject) => {		
		uni.request({
			...options,
			url: `${BASE_URL}${options.url}`,
			header: {
				...options.header || {},
				"access-key": ACCESS_KEY,
			}
		}).then((res) => {
			if (res.data.errCode === 0) {
				resolve(res.data)
			} else {
				uni.showModal({
					title: '提示',
					content: res.data.errMsg || '抱歉，我们遇到了一些问题。请稍后再试',
					showCancel: false
				})
				reject(res)
			}
		}).catch((err) => {
			reject(err)
			uni.showModal({
				title: '提示',
				content: err.errMsg || '抱歉，我们遇到了一些问题。请稍后再试',
				showCancel: false
			})
		})
	})
}

// 首页轮播图
export const getBanner = () => {
	return request({
		url: '/homeBanner',
	})
}

// 每日推荐
export const getDaily = () => {
	return request({
		url: '/randomWall'
	})
}

// 分类列表
export const getClassify = (data) => {
	return request({
		url: '/classify',
		data,
	})
}

// 资讯公告
export const getNotice = (data) => {
	return request({
		url: '/wallNewsList',
		data
	})
}

// 分类中壁纸列表
export const getWallList = (data) => {
	return request({
		url: '/wallList',
		data
	})
}

// 壁纸详情
export const getWallDetail = (data) => {
	return request({
		url: '/detailWall',
		data,
	})
}

// 评分
export const setScore = (data) => {
	return request({
		url: '/setupScore',
		data
	})
}

// 下载
export const downloadWall = (data) => {
	return request({
		url: '/downloadWall',
		data
	})
}

// 用户信息
export const getUserInfo = (data) => {
	return request({
		url: '/userInfo',
		data
	})
}

// 用户壁纸信息
export const getuserWall = (data) => {
	return request({
		url: '/userWallList',
		data
	})
} 

export const searchWall = (data) => {
	return request({
		url: '/searchWall',
		data
	})
}