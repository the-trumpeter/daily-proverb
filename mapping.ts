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

// accumulative verses: chapter
export let chapterIndexing: Map<number, number> = new Map();
let runningTotal = 0;

for (const [chapter, verseCount] of psalmsChapterLengths) {
	runningTotal += verseCount;
	chapterIndexing.set(runningTotal, chapter);
}

// console.log(chapterIndexing)

export { }