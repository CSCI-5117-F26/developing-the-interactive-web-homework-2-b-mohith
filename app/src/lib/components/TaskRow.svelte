<script lang="ts">
	let { id, text, done = false }: { id: string; text: string; done?: boolean } = $props();
</script>

<li>
	<a href={`/todo/${id}`}>{text}</a>

	{#if done}
		<span>✓ Completed</span>
	{:else}
		<form method="POST" action={`/todo/${id}?/complete`}>
			<button class="secondary" type="submit" aria-label={`Mark as done: ${text}`}>
				Mark as done
			</button>
		</form>
	{/if}
</li>

<style>
	li {
		display: flex;
		align-items: center;
		gap: 0.5rem 1rem;
		padding-block: 0.65rem;
		border-top: 1px solid var(--rule);
	}

	a {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
		white-space: pre-wrap;
	}

	span {
		color: var(--muted);
	}

	@media (max-width: 28rem) {
		li {
			flex-wrap: wrap;
		}
		a {
			flex-basis: 100%;
		}
	}
</style>
