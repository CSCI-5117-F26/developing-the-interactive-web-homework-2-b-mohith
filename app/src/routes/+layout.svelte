<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="https://fonts.cdnfonts.com/css/death-note-font" />
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
