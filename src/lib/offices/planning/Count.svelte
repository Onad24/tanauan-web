<script>
	import { onMount } from 'svelte';
	import { cubicOut } from 'svelte/easing';
	import { Tween } from 'svelte/motion';
	import { calm } from './reveal.js';

	/** A number that runs from `from` to `to` once `on` is true */
	let { from, to, on, format } = $props();

	// Starts at the final number, so it is right without scripts too
	const number = new Tween(to, { duration: 1300, easing: cubicOut });
	let ready = $state(false);

	onMount(() => {
		if (calm()) return;
		ready = true;
	});
	$effect(() => {
		if (!ready) return;
		if (on) number.set(to);
		else number.set(from, { duration: 0 });
	});
</script>

<span aria-hidden="true">{format(number.current)}</span><span class="sr-only">{format(to)}</span>
