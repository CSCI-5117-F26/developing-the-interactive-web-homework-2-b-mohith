<script lang="ts">
	import { goto } from '$app/navigation';

	let {
		categories,
		selectedId = '',
		path,
		label
	}: {
		categories: { id: string; name: string }[];
		selectedId?: string;
		path: '/todos' | '/done';
		label: string;
	} = $props();
</script>

<select
	aria-label={label}
	value={selectedId}
	onchange={(event) => {
		const category = event.currentTarget.value;
		void goto(category ? `${path}/${category}` : path, { reset: false });
	}}
>
	<option value="">All</option>
	{#each categories as category (category.id)}
		<option value={category.id}>{category.name}</option>
	{/each}
</select>

<style>
	select {
		width: min(100%, 22rem);
		font-size: 1.4rem;
	}
</style>
