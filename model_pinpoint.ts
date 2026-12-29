export interface pinpoint {
	book: string,
	start: {
		chapter: number,
		verse: number
	},
	end: {
		chapter: number,
		verse: number
	} | undefined,
}

export function reference(pin: pinpoint): string {
	if (pin.end) {
		return `${pin.book} ${pin.start.chapter}:${pin.start.verse}\u2013${pin.end.chapter}:${pin.end.verse}`
	} else {
		return `${pin.book} ${pin.start.chapter}:${pin.start.verse}`
	}
}
export function bibleGatewayLink(pin: pinpoint): string {
	//	https://www.biblegateway.com/passage/?search=Luk+15:11-15:32&version=NIV

	var search = `${pin.book}+${pin.start.chapter}:${pin.start.verse}`
	if (pin.end) {
		search = search + `-${pin.end.chapter}:${pin.end.verse+1}`
	}
	return `https://www.biblegateway.com/passage/?search=${search}&version=NIV`
}
export { }