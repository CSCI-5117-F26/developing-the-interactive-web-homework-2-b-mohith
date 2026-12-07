<script lang="ts">
	import type { PageProps } from './$types';
	import SignedInHeader from '../../../lib/components/SignedInHeader.svelte';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Edit task | Task Note</title>
</svelte:head>

<main>
	<SignedInHeader />
	<h1>Edit task</h1>

	<form method="POST" action="?/save">
		<label for="task-text">Task text</label>
		<textarea id="task-text" name="text" rows="8" required>{data.text}</textarea>

		{#if form?.message}
			<p role="alert">{form.message}</p>
		{/if}

		<button type="submit">Save changes</button>
	</form>
	{#if data.done}
	<p>✓ Completed</p>
{:else}
	<form method="POST" action="?/complete">
		<button type="submit">Mark as done</button>
	</form>
{/if}
</main>

<style>
	main {
		max-width: 42rem;
		margin: 2rem auto;
		padding: 1.5rem;
		border-left: 0.35rem solid #7b2636;
		background: #f3ebd7;
		color: #211b18;
	}

	h1 {
		font-family: Georgia, serif;
	}

	form {
		display: grid;
		gap: 0.75rem;
	}

	textarea {
		padding: 0.75rem;
		font: inherit;
		resize: vertical;
	}

	button {
		justify-self: start;
		padding: 0.6rem 0.9rem;
		border: 0;
		border-radius: 0.25rem;
		background: #7b2636;
		color: white;
		font: inherit;
		cursor: pointer;
	}
</style>
