import { json } from '@sveltejs/kit';

// This address used to return the chatbot's secret API key to anyone who opened it.
// The key must stay on the server: the chatbot uses /api/chat instead.
export function GET() {
	return json({ error: 'Not found' }, { status: 404 });
}
