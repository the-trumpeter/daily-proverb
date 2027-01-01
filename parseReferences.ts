import Papa from "papaparse"
import { Pinpoint } from "./model_pinpoint";
import { addRelatedField } from "./add-related";
import { fetchVerse } from "./fetchVerse";

interface ReferenceRow {
	proverb: string;
	reference: string;
	votes: number;
}

function parseSingleReference(reference: string): {book: string, chapter: number, verse: number} {
	// "Pro.10.1"
	const parts = reference.split(".")
	if (parts.length !== 3) {
		throw new Error(`Invalid reference format: ${reference}`)
	}
	const book = parts[0]
	const chapter = parseInt(parts[1])
	const verse = parseInt(parts[2])
	return { book, chapter, verse }
}

function parseReference(reference: string): Pinpoint {
	// "Pro.10.1"
	// "Pro.10.1-Pro.10.2"
	const rangeParts = reference.split("-")
	if (rangeParts.length > 2) {
		throw new Error(`Invalid reference format: ${reference}`)
	}

	const startPinpoint = parseSingleReference(rangeParts[0])
	if (rangeParts.length === 1) {
		return new Pinpoint(startPinpoint.book, { chapter: startPinpoint.chapter, verse: startPinpoint.verse })
	}
	const endPinpoint = parseSingleReference(rangeParts[1])
	const pinpoint = new Pinpoint(
		startPinpoint.book,
		{ chapter: startPinpoint.chapter, verse: startPinpoint.verse },
		{ chapter: endPinpoint.chapter, verse: endPinpoint.verse }
	)
	return pinpoint
}


async function fetchReferences(verse: Pinpoint) {


	const tsvString = await fetch('./related-passages.tsv').then(response => response.text());


	const headerMap: Record<string, keyof ReferenceRow> = {
		'From Verse': 'proverb',
		'To Verse': 'reference',
		'Votes': 'votes',
	};
	

	const { data } = Papa.parse<ReferenceRow>(tsvString, {
		delimiter: '\t',
		header: true,
		dynamicTyping: true,
		skipEmptyLines: true,
		transformHeader: (rawHeader: string) => {
			const clean = rawHeader.trim();
			return headerMap[clean] ?? clean;
		},
	});

	// console.trace(data)

	const comparable = verse.book + "." + verse.start.chapter + "." + verse.start.verse
	var relevant = data.filter((x: ReferenceRow) => {
		// const pinpoint = parseReference(x.proverb)
		return x.proverb === comparable
	}).sort((a, b) => b.votes - a.votes)

	// console.trace(relevant)

	// remove other proverbs references
	relevant = relevant.filter((x: ReferenceRow) => !x.reference.startsWith("Pro"))

	for (const passage of relevant) {
		const pinpoint = parseReference(passage.reference)
		// const heading = passage.proverb
		await addRelatedField(undefined, pinpoint)
	}


}

export { fetchReferences }