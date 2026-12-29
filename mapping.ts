//Inclusive.
const psalmsChapterLengths = new Map([
	// [chapter, #verses]
	[10, 32],
	[11, 31],
	[12, 28],
	[13, 25],
	[14, 35],
	[15, 33],
	[16, 33],
	[17, 28],
	[18, 24],
	[19, 29],
	[20, 30],
	[21, 31],
	[22, 16]
])

/** The accumulative number of verses mapped to each chapter of Psalms, starting at 10.
 */
export const chapterIndexing = new Map([
	[0, 10],
	[32, 11],
	[63, 12],
	[91, 13],
	[116, 14],
	[151, 15],
	[184, 16],
	[217, 17],
	[245, 18],
	[269, 19],
	[298, 20],
	[328, 21],
	[359, 22]
])

// console.log(chapterIndexing)

export { }