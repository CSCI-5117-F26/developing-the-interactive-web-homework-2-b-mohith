<script lang="ts">
	import type { PageProps } from './$types';
	import SignedInHeader from '../../../lib/components/SignedInHeader.svelte';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Edit task | Task Note</title>
</svelte:head>

<main class="shell narrow stack">
	<SignedInHeader />
	<section class="paper stack">
		<div class="actions">
			<a href="/todos">← Back to active tasks</a>
			{#if data.done}
				<span class="status">✓ Completed</span>
			{/if}
		</div>
		<h1>Edit task</h1>

		<form method="POST" action="?/save" class="stack">
			<div class="field">
				<label for="task-text">Task text</label>
				<textarea id="task-text" name="text" rows="6" required>{data.text}</textarea>
			</div>
			<div class="field category">
				<label for="task-category">Category</label>
				<select id="task-category" name="categoryId" value={data.categoryId}>
					<option value="">No category</option>
					{#each data.categories as category (category.id)}
						<option value={category.id}>{category.name}</option>
					{/each}
				</select>
			</div>

			{#if form?.message}
				<p role="alert">{form.message}</p>
			{/if}
			<div class="actions">
				<button type="submit">Save changes</button>
				{#if !data.done}
					<button class="secondary" type="submit" form="complete-task">Mark as done</button>
				{/if}
			</div>
		</form>

		{#if !data.done}
			<form method="POST" action="?/complete" id="complete-task" hidden></form>
		{/if}
	</section>
</main>

<style>
	.category {
		width: min(100%, 20rem);
	}
	.status {
		margin-inline-start: auto;
		color: var(--muted);
	}
</style>
