/** @type {import('@sveltejs/kit').HandleClientError} */
export function handleError({ error }) {
	const message = error instanceof Error ? error.message : String(error);
	console.error('handleError:', message);
	const pre = document.getElementById('errors');
	if (pre) pre.textContent += `handleError: ${message}\n`;
}
