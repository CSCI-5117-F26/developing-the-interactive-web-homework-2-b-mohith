<script lang="ts">
	import TaskRow from '../../lib/components/TaskRow.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Completed tasks | Task Note</title>
</svelte:head>

<main>
	<h1>Completed tasks</h1>
	<a href="/todos">Back to active tasks</a>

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