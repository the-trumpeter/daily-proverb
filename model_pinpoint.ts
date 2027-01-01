export class Pinpoint {
	book: string;
	start: { chapter: number; verse: number };
	end?: { chapter: number; verse: number };

	constructor(book: string, start: { chapter: number; verse: number }, end?: { chapter: number; verse: number }) {
		this.book = book;
		this.start = start;
		this.end = end;
	}

	get reference(): string {
		if (this.end) {
			return `${this.book} ${this.start.chapter}:${this.start.verse}–${this.end.chapter}:${this.end.verse}`;
		}
		return `${this.book} ${this.start.chapter}:${this.start.verse}`;
	}

	get link(): string {
		let search = `${this.book}+${this.start.chapter}:${this.start.verse}`;
		if (this.end) {
			search += `-${this.end.chapter}:${this.end.verse}`;
		}
		return `https://www.biblegateway.com/passage/?search=${search}&version=NIV`;
	}
}