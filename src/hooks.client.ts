import { sessionStore } from '#lib/services/storage.js';

export const handleError = ({
	error,
	event,
	status,
	message
}: {
	error: unknown;
	event: { route: { id: string | null }; url: URL };
	status: number;
	message: string;
}) => {
	console.error('[AQA Dashboard] Client error:', { status, message, route: event.route.id, error });

	if (
		typeof window !== 'undefined' &&
		error instanceof Error &&
		(error.message.includes('dynamically imported module') ||
			error.message.includes('Failed to fetch dynamically imported module') ||
			error.message.includes('Importing a module script failed'))
	) {
		const key = 'chunk_reload';
		if (!sessionStore.get(key)) {
			sessionStore.set(key, '1');
			window.location.reload();
			return;
		}
	}

	return {
		message: status === 404 ? 'Слайд або розділ не знайдено' : 'Неочікувана помилка дашборду'
	};
};
