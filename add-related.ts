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
import { Pinpoint } from "./model_pinpoint.js"


export async function addRelatedField(heading: string | undefined, pinpoint: Pinpoint) {

	// Find Reference
	const ref = pinpoint.reference

	// Find Verse
	const verse = `"${(await fetchVerse(pinpoint)).firstVerse}"`

	// Bible Gateway Link
	const link = pinpoint.link


	const head = heading ?? ""
	const html = `
		<div class="related">
			<div class="related-header">${head}</div>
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

export { }