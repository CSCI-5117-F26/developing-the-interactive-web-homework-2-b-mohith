<script lang="ts">
	import TaskRow from '../../../lib/components/TaskRow.svelte';
	import SignedInHeader from '../../../lib/components/SignedInHeader.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed tasks | Task Note</title>
</svelte:head>

<main>
	<SignedInHeader />
	<h1>{data.selectedCategory ? `${data.selectedCategory.name} — Completed` : 'Completed tasks'}</h1>

{#if data.selectedCategory}
	<a href={`/todos/${data.selectedCategory.id}`}>Active in this category</a>
	<a href="/done">All completed tasks</a>
{/if}

	{#if data.todos.length}
		<ul>
			{#each data.todos as todo (todo.id)}
				<TaskRow id={todo.id} text={todo.text} done />
			{/each}
		</ul>
	{:else}
		<p>No completed tasks yet.</p>
	{/if}
</main>
