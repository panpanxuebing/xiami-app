export const getStatusBarHeight = () => {
	const SYSTEM_INFO = uni.getSystemInfoSync()
	return SYSTEM_INFO.statusBarHeight;
}

export const getTitleBarHeight = () => {
	if(uni.getMenuButtonBoundingClientRect) {
		const MENU_INFO = uni.getMenuButtonBoundingClientRect();
		const { top, height } = MENU_INFO;
		return (top - getStatusBarHeight()) * 2 + height
	}
	return 0
}

export const geteBarHeight = () => {
	return getStatusBarHeight() + getTitleBarHeight()
}