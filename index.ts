import { fetchVerse } from "./fetchVerse.js"
import { chapterIndexing } from "./mapping.js"
import { Pinpoint } from "./model_pinpoint.js"
import { renderDailyProverb } from "./renderDailyProverb.js"
import { } from "./share.js"
import { fetchReferences } from "./parseReferences.js"


export const translation = "BSB"

async function getProverbOfDay(): Promise<{ firstVerse: string, reference: string, rawReference: string, pinpoint: Pinpoint }> {
	const date = new Date()
	const year = date.getFullYear().toString()
	const month = (date.getMonth() + 1).toString()
	const day = date.getDate().toString()

	const seed = parseInt(year + month + day)
	console.debug("seed: ", seed)

	const maxVerse = Array.from(chapterIndexing.keys())[chapterIndexing.size - 1]

	const BIG_PRIME = 1103515245n

	const index = Number(
		((BigInt(seed) * BIG_PRIME + 12345n) % BigInt(maxVerse)) + 1n
	)
	console.info("Today's index: ", index)

	const chapterKey: number | undefined = Array.from(chapterIndexing.keys())
		.sort((a, b) => a - b)
		.findLast((key) => (key < index))
	if (chapterKey === undefined) {
		throw new Error("Resulting index not present in verses")
	}
	console.info("identified chapter key: ", chapterKey)
	const chapter: number | undefined = chapterIndexing.get(chapterKey)
	console.log("Chapter: ", chapter)
	if (!chapter) {
		throw new Error("Resulting index not present in verses")
	}
	const verse: number = (index - chapterKey)
	console.log("Verse number: ", verse)

	const pin: Pinpoint = new Pinpoint("Pro", {
		chapter: chapter,
		verse: verse
	})

	const verseContent = await fetchVerse(pin)
	
	return { ...verseContent, pinpoint: pin }

}

export var shareable: {
    firstVerse: string;
    reference: string;
    rawReference: string;
    pinpoint: Pinpoint;
} | undefined = undefined

try {
	const date = new Date().toLocaleDateString(undefined, {
		weekday: 'short',
		year: 'numeric',
		month: 'short',
		day: 'numeric',
	  })
	const verse = await getProverbOfDay()
	renderDailyProverb(date, verse.firstVerse, verse.reference)
	shareable = verse

	fetchReferences(verse.pinpoint)

} catch (error) {
	console.error(error)
}


export { }