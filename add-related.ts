/*
<div class="related">
	<div class="related-header">${heading}</div>
	<div class="verse2">
		<span id="text">${verse}</span>
	</div>
	<div class="reference2">
		<a href="https://www.biblegateway.com/passage/?search=Luke+15:11-32&version=NIV">Luke 15:11&ndash;32</a>
	</div>
</div>
*/

import { fetchVerse } from "./fetchVerse.js"
import { bibleGatewayLink, pinpoint, reference } from "./model_pinpoint.js"


export async function addRelatedField(heading: string | undefined, pinpoint: pinpoint) {

	// Find Reference
	const ref = reference(pinpoint)

	// Find Verse
	var verse: string | undefined
	if (!pinpoint.end) { //assuming passage is one verse
		verse = (await fetchVerse(pinpoint)).firstVerse
		verse = `"${verse}"`
	} else {
		verse = ""
	}

	// Bible Gateway Link
	const link = bibleGatewayLink(pinpoint)


	
	const html = `
		<div class="related">
			<div class="related-header">${heading}</div>
			<div class="verse2">
				<span>${verse}</span>
			</div>
			<div class="reference2">
				<a href="${link}">${ref}</a>
			</div>
		</div>
	`

	const relatedContainer = document.getElementById("related-passages")
	relatedContainer?.insertAdjacentHTML("beforeend", html)

}

interface RelatedPassage {
	proverb: string
	heading: string
	passage: pinpoint
}

export async function fetchRelated(reference: string) {

	const response = await fetch('./related-passages.json');
	const data = await response.json();
	const relevant = data.related_passages.filter((x: RelatedPassage) => x.proverb == reference)

	const container = document.getElementById("related-passages")
	if (container) {
		container.innerHTML = ""
	}
	
	for (const passage of relevant) {
		const related = passage as RelatedPassage;
		addRelatedField(related.heading, related.passage)
	}
}


export { }