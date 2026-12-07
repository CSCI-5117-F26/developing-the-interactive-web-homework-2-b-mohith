<script lang="ts">
	let { id, text, done = false }: { id: string; text: string; done?: boolean } = $props();
</script>

<li class:completed={done}>
	<a href={`/todo/${id}`}>{text}</a>

	{#if done}
		<span>✓ Completed</span>
	{:else}
		<form method="POST" action={`/todo/${id}?/complete`}>
			<button type="submit" aria-label={`Mark as done: ${text}`}>Mark as done</button>
		</form>
	{/if}
</li>
<style>
	li {
		border-bottom: 1px solid #cbbfa9;
	}

	a {
		display: block;
		overflow: hidden;
		padding: 0.75rem 0;
		color: inherit;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	a:hover {
		color: #7b2636;
	}
	li {
	display: flex;
	align-items: center;
	gap: 0.75rem;
}

a {
	flex: 1;
	min-width: 0;
}

.completed a {
	text-decoration: line-through;
}
</style>