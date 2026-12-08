<script lang="ts">
	import CategoryFilter from '../../../lib/components/CategoryFilter.svelte';
	import TaskRow from '../../../lib/components/TaskRow.svelte';
	import SignedInHeader from '../../../lib/components/SignedInHeader.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed tasks | Task Note</title>
</svelte:head>

<main class="shell narrow stack">
	<SignedInHeader />
	<section class="paper stack">
		<h1>Completed tasks</h1>

		<div class="actions">
			<CategoryFilter
				categories={data.categories}
				selectedId={data.selectedCategory?.id}
				path="/done"
				label="Filter completed tasks by category"
			/>

			{#if data.selectedCategory}
				<a href={`/todos/${data.selectedCategory.id}`}>Active in this category</a>
			{/if}
		</div>

		{#if data.todos.length}
			<ul class="task-list">
				{#each data.todos as todo (todo.id)}
					<TaskRow id={todo.id} text={todo.text} done />
				{/each}
			</ul>
		{:else}
			<p class="empty">No completed tasks yet.</p>
		{/if}
	</section>
</main>
