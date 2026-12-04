<script lang="ts">
	let { text }: { text: string } = $props();
</script>

<li>{text}</li>

<style>
	li {
		overflow: hidden;
		padding: 0.75rem 0;
		border-bottom: 1px solid #cbbfa9;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>