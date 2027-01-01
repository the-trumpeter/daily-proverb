import type { Pinpoint } from "./model_pinpoint.js";
import { translation } from "./index.js";

//MARK: fetchVerse
/**
 * Fetch bible verse or verse range from bible.helloao.org
 * @returns Verse text and formatted and raw references
 */
export async function fetchVerse(
	pin: Pinpoint
): Promise<{ firstVerse: string; reference: string; rawReference: string }> {

	const book = pin.book
	const chapter = pin.start.chapter
	const verse = pin.start.verse

	if (pin.end && (pin.end.chapter < chapter || (pin.end.chapter === chapter && pin.end.verse < verse))) {
		throw new Error(`Invalid verse range: ${pin.reference}`)
	}

	// Check if within site intentions
	// if (!(book == "Pro") && !(book == "PRO")) {
	// 	console.warn("Asked to fetch a book other than Proverbs ('Pro'). Fetching anyway...");
	// }
	// if (chapter < 10 || (pin.end?.chapter ?? chapter) > 22) {
	// 	console.warn("Asked to fetch a verse outside c. 10-22. Fetching anyway...");
	// }

	const end = pin.end
	const verseReference = `Proverbs ${chapter}:${verse}${end ? `–${end.chapter}:${end.verse}` : ""} <small>(${translation})</small>`;
	const rawReference = `${book} ${chapter}:${verse}${end ? `–${end.chapter}:${end.verse}` : ""}`
	const lastChapter = end?.chapter ?? chapter
	const verseTexts: string[] = []

	for (let currentChapter = chapter; currentChapter <= lastChapter; currentChapter++) {
		const url = `https://bible.helloao.org/api/${translation}/${book.toUpperCase()}/${currentChapter}.simple.json`
		console.log(`Fetching ${pin.reference} ${url}`)
		const response = await fetch(url)
		if (!response.ok) {
			throw new Error(`Failed to fetch ${book} ${currentChapter}: ${response.status} ${response.statusText}`)
		}
		const json = await response.json()
		const startVerse = currentChapter === chapter ? verse : 1
		const endVerse = currentChapter === lastChapter ? (end?.verse ?? verse) : Infinity
		const matchingVerses = json.chapter.content.filter(
			(item: { type: string; number?: number; text?: string }) =>
				item.type === "verse" && item.number !== undefined &&
				item.number >= startVerse && item.number <= endVerse
		)
		const requiredVerses = [
			...(currentChapter === chapter ? [verse] : []),
			...(end && currentChapter === lastChapter ? [end.verse] : [])
		]
		for (const requiredVerse of requiredVerses) {
			if (!matchingVerses.some((item: { number?: number }) => item.number === requiredVerse)) {
				throw new Error(`Cannot find verse ${verseReference}`);
			}
		}

		verseTexts.push(...matchingVerses.map(
			(item: { text?: string }) => item.text?.trim().replace(/\s+/g, " ") ?? ""
		).filter(Boolean))
	}

	if (verseTexts.length === 0) {
		console.log("Cannot find verse ", verseReference);
		throw new Error(`Cannot find verse ${verseReference}`);
	}

	const formattedVerse = verseTexts.join(" ").replace("LORD", "Lord")

	// Return verse and reference
	return {
		firstVerse: formattedVerse,
		reference: verseReference,
		rawReference
	};
}

export { }