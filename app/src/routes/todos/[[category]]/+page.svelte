<script lang="ts">
	import TaskRow from '../../../lib/components/TaskRow.svelte';
	import SignedInHeader from '../../../lib/components/SignedInHeader.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Active tasks | Task Note</title>
</svelte:head>

<main>
	<SignedInHeader />

	<section>
		<h1>{data.selectedCategory ? `${data.selectedCategory.name} — Active` : 'Active tasks'}</h1>

{#if data.selectedCategory}
	<a href="/todos">All active tasks</a>
	<a href={`/done/${data.selectedCategory.id}`}>Completed in this category</a>
{/if}

		<form method="POST" action="?/addTask">
			<label for="task-text">New task</label>
			<textarea id="task-text" name="text" rows="2" required></textarea>
			<button type="submit">Add task</button>
		</form>

		{#if form?.message}
			<p role="alert">{form.message}</p>
		{/if}

		{#if data.todos.length}
			<ul>
				{#each data.todos as todo (todo.id)}
					<TaskRow id={todo.id} text={todo.text} />
				{/each}
			</ul>
		{:else}
			<p>No active tasks yet.</p>
		{/if}
	
	</section>
	<section aria-labelledby="categories-heading">
	<h2 id="categories-heading">Categories</h2>

	<form method="POST" action="?/addCategory">
		<label for="category-name">New category</label>
		<input id="category-name" name="name" required />
		<button type="submit">Add category</button>
	</form>

	{#if data.categories.length}
		<ul>
			{#each data.categories as category (category.id)}
				<li>
					<a
	href={`/todos/${category.id}`}
	aria-current={data.selectedCategory?.id === category.id ? 'page' : undefined}
>
	{category.name}
</a>

					<form method="POST" action="?/deleteCategory">
						<input type="hidden" name="categoryId" value={category.id} />
						<button type="submit" aria-label={`Delete category ${category.name}`}>
							Delete
						</button>
					</form>
				</li>
			{/each}
		</ul>
	{:else}
		<p>No categories yet.</p>
	{/if}
</section>
</main>

<style>
	main {
		max-width: 44rem;
		margin: 2rem auto;
		padding: 0 1rem;
		color: #211b18;
	}

	section {
		padding: 1.5rem;
		border-left: 0.35rem solid #7b2636;
		background: #f3ebd7;
	}

	h1 {
		margin: 0 0 1rem;
		font-family: Georgia, serif;
	}

	form {
		display: grid;
		gap: 0.5rem;
	}

	textarea {
		padding: 0.6rem;
		font: inherit;
		resize: vertical;
	}

	button {
		justify-self: start;
		border: 0;
		border-radius: 0.25rem;
		padding: 0.6rem 0.9rem;
		background: #7b2636;
		color: white;
		font: inherit;
		cursor: pointer;
	}

	ul {
		padding: 0;
		list-style: none;
	}

	ul {
		overflow: hidden;
		padding: 0.75rem 0;
		border-bottom: 1px solid #cbbfa9;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
