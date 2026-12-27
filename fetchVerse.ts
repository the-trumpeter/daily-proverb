import type { pinpoint } from "./model_pinpoint.js";
import { reference } from "./model_pinpoint.js"
import { translation } from "./index.js";

//MARK: fetchVerse
/**
 * Fetch bible verse from bible.helloao.org
 * @param {string} book
 * @param {number} chapter
 * @param {number} verse
 * @returns {{ firstVerse: string, reference: string }}
 */
export async function fetchVerse(
	pin: pinpoint
): Promise<{ firstVerse: any; reference: string, rawReference: string /*firstHeading: string | undefined*/ }> {

	const book = pin.book
	const chapter = pin.start.chapter
	const verse = pin.start.verse

	if (pin.end) {
		console.warn(`fetchVerse can only take one verse, the first verse from ${reference(pin)} will be returned`)
	}

	// Check if within site intentions
	if (!(book == "Pro") && !(book == "PRO")) {
		console.warn("Asked to fetch a book other than Proverbs ('Pro'). Fetching anyway...");
	}
	if (!(10 <= chapter) || !(chapter <= 22)) {
		console.warn("Asked to fetch a verse outside c. 10-22. Fetching anyway...");
	}

	const verseReference = `${/*book*/"Proverbs"} ${chapter}:${verse} <small>(${translation})</small>`;

	// Fetch chapter
	console.log(`Fetching https://bible.helloao.org/api/${translation}/${book.toUpperCase()}/${chapter}.simple.json`)
	const response = await fetch(`https://bible.helloao.org/api/${translation}/${book.toUpperCase()}/${chapter}.simple.json`);
	const json = await response.json();

	// Extract verse
	// console.log(json.chapter.content)
	const verseRaw: string = json.chapter.content.find((x: any) => (x.type = "verse") && (x.number == verse)).text;
	if (!verseRaw) {
		console.log("Cannot find verse ", verseReference);
		throw new Error(`Cannot find verse ${verseReference}`);
	}

	const formattedVerse = verseRaw.trim().replace("\n", " ").replace("LORD", "Lord")

	// Return verse and reference
	return {
		firstVerse: formattedVerse,
		reference: verseReference,
		rawReference: `${book} ${chapter}:${verse}`
		// firstHeading: heading
	};
}

export { }