import { tick } from 'svelte';
import { calm } from '$lib/offices/planning/reveal.js';

/** Brings the checklist on screen after a service was picked */
export async function openHelp() {
	await tick();
	document.getElementById('help').scrollIntoView({ behavior: calm() ? 'instant' : 'smooth' });
}
