export function renderDailyProverb(date: string, verse: string, reference: string) {
	const dateField = document.getElementById("date")
	const verseField = document.getElementById("verse-text")
	const refField = document.getElementById("reference")

	if (
		!dateField ||
		!verseField ||
		! refField
	) { console.error("One or more bad element ids"); return }

	dateField.textContent = date
	verseField.textContent = verse
	refField.innerHTML = reference
}

export { }