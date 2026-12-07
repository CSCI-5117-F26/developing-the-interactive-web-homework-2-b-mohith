<script lang="ts">
	import { page } from '$app/state';

	const heading = $derived(page.status === 404 ? 'Page not found' : 'Something went wrong');
</script>

<svelte:head>
	<title>{heading} | Task Note</title>
</svelte:head>

<main>
	<p class="status">{page.status}</p>
	<h1>{heading}</h1>
	<a href="/todos">← Back to active tasks</a>
</main>

<style>
	main {
		box-sizing: border-box;
		width: min(36rem, calc(100% - 2rem));
		margin: 3rem auto;
		padding: 2rem;
		border-left: 0.35rem solid #7b2636;
		background: #f3ebd7;
		color: #211b18;
	}

	.status {
		margin: 0;
		color: #7b2636;
		font-weight: bold;
	}

	h1 {
		margin: 0.5rem 0 1rem;
		font-family: Georgia, serif;
	}

	a {
		color: #7b2636;
	}
</style>