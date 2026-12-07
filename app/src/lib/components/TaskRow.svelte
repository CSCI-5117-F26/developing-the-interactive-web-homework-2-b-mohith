<script lang="ts">
	let { id, text }: { id: string; text: string } = $props();
</script>

<li>
	<a href={`/todo/${id}`}>{text}</a>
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
</style>