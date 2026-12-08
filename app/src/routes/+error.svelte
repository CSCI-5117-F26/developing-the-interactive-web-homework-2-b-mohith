<script lang="ts">
	import { page } from '$app/state';

	const heading = $derived(page.status === 404 ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
	<title>{heading} | Task Note</title>
</svelte:head>

<main class="shell narrow">
	<section class="paper stack">
		<p class="status">{page.status}</p>
		<h1>{heading}</h1>
		<div class="actions">
			<a class="button" href="/todos">← Back to active tasks</a>
		</div>
	</section>
</main>

<style>
	.status {
		color: var(--wine-dark);
		font-size: 1.5rem;
	}
</style>
