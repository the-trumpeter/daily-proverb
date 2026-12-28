import { shareable } from "./index.js"

function shareVerse() {
	if (!shareable) {
		throw new Error("No share data")
	}
	const shareData = {
		title: "Today's proverb of the day",
		text:
			`Today's proverb of the day:

"${shareable.firstVerse}"
\t—${shareable.reference.replace("<small>", "").replace("</small>", "")}

${"daily-proverb.com"}`,
		// url: window.location.href,
	  };

	navigator.share(shareData)
	console.log("Shared verse!")
}

const button = document.getElementById("sharebutton")
if (button) {
	button.addEventListener("click", () => {
		console.debug("button click!")
		shareVerse()
	})
} else {
	throw new Error("Share button does not exist")
}

export { }