/**
 * Пошук і підсвітка у вмісті карток. Вміст — це HTML, а шукає людина видимий текст:
 * назви тегів, класи та нутрощі `&amp;` не повинні ні знаходитись, ні підсвічуватись.
 */

const TAG = /(<\/?[a-z](?:"[^"]*"|'[^']*'|[^>"'])*>)/i;
const INLINE_TAG = /<\/?(?:strong|b|em|i|span|code|a|mark|sub|sup|small)\b[^>]*>/gi;
const ENTITY = '&(?:#\\d+|#x[\\da-f]+|[a-z][a-z\\d]*);';

const MARK_CLASS = 'bg-cyan-500/40 text-cyan-200 px-0.5 rounded font-bold shadow-[0_0_8px_#00f0ff]';

/** Видимий текст фрагмента HTML, в один рядок. */
export function htmlToText(html: string): string {
	return html
		.replace(INLINE_TAG, '')
		.split(TAG)
		.map((part, i) => (i % 2 ? ' ' : part))
		.join('')
		.replace(/&nbsp;/g, ' ')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#0*39;/g, "'")
		.replace(/&#(\d+);/g, (_m, code) => String.fromCodePoint(Number(code)))
		.replace(/&amp;/g, '&')
		.replace(/\s+/g, ' ')
		.trim();
}

/** Запит → шаблон, що збігається з тим самим текстом, записаним в HTML. */
function queryPattern(query: string): string {
	return query
		.trim()
		.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
		.replace(/&/g, `(?:&amp;|&(?!(?:#\\d+|#x[\\da-f]+|[a-z][a-z\\d]*);))`)
		.replace(/</g, '(?:&lt;|<)')
		.replace(/>/g, '(?:&gt;|>)')
		.replace(/\s+/g, '\\s+');
}

/** Обгортає збіги у `<mark>`, не чіпаючи тегів і сутностей. */
export function highlightHtml(html: string, query: string): string {
	if (!query.trim()) return html;
	const regex = new RegExp(`(${queryPattern(query)})|${ENTITY}`, 'gi');
	return html
		.split(TAG)
		.map((part, i) =>
			i % 2
				? part
				: part.replace(regex, (all, hit) =>
						hit ? `<mark class="${MARK_CLASS}">${hit}</mark>` : all
					)
		)
		.join('');
}
