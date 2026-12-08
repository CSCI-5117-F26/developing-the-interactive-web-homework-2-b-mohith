<script lang="ts">
	import CategoryFilter from '../../../lib/components/CategoryFilter.svelte';
	import TaskRow from '../../../lib/components/TaskRow.svelte';
	import SignedInHeader from '../../../lib/components/SignedInHeader.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Active tasks | Task Note</title>
</svelte:head>

<main class="shell stack">
	<SignedInHeader />

	<div class="workspace">
		<section class="paper stack" aria-labelledby="tasks-heading">
			<h1 id="tasks-heading">Active tasks</h1>

			<div class="actions">
				<CategoryFilter
					categories={data.categories}
					selectedId={data.selectedCategory?.id}
					path="/todos"
					label="Filter active tasks by category"
				/>

				{#if data.selectedCategory}
					<a class="button" href={`/done/${data.selectedCategory.id}`}>
						Completed in this category
					</a>
				{/if}
			</div>

			<form class="composer" method="POST" action="?/addTask">
				<div class="field">
					<label for="task-text">New task</label>
					<textarea id="task-text" name="text" rows="2" required></textarea>
				</div>
				<button type="submit">Add task</button>
			</form>

			{#if form?.message}
				<p role="alert">{form.message}</p>
			{/if}

			{#if data.todos.length}
				<ul class="task-list">
					{#each data.todos as todo (todo.id)}
						<TaskRow id={todo.id} text={todo.text} />
					{/each}
				</ul>
			{:else}
				<p class="empty">No active tasks yet.</p>
			{/if}
		</section>

		<section class="paper stack" aria-labelledby="categories-heading">
			<h2 id="categories-heading">Categories</h2>
			<form class="field" method="POST" action="?/addCategory">
				<label for="category-name">New category</label>
				<input id="category-name" name="name" required />
				<button type="submit">Add category</button>
			</form>

			{#if data.categories.length}
				<ul class="task-list">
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
								<button
									class="secondary"
									type="submit"
									aria-label={`Delete category ${category.name}`}
								>
									Delete
								</button>
							</form>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="empty">No categories yet.</p>
			{/if}
		</section>
	</div>
</main>

<style>
	.workspace {
		display: grid;
		gap: 1rem;
		align-items: start;
	}
	.composer {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		gap: 0.5rem;
	}
	.composer .field {
		flex: 1 1 13rem;
	}
	.field button {
		justify-self: start;
		margin-top: 0.25rem;
	}
	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.6rem;
		padding-block: 0.5rem;
		border-top: 1px solid var(--rule);
	}
	li a {
		min-width: 0;
		overflow-wrap: anywhere;
	}
	a[aria-current='page'] {
		font-weight: bold;
	}
	@media (min-width: 55rem) {
		.workspace {
			grid-template-columns: minmax(0, 2.2fr) minmax(0, 1fr);
		}
	}
</style>
