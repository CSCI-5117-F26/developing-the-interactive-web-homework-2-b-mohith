<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>Task Note</h1>
<p>Welcome, {data.name}.</p>