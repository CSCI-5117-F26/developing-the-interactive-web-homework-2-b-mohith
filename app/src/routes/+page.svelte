<script lang="ts">
	import { authClient } from '../lib/auth-client.js';

	let pending = $state(false);
	let message = $state('');

	async function signIn() {
		pending = true;
		message = '';

		try {
			const { error } = await authClient.signIn.social({
				provider: 'github',
				callbackURL: '/todos'
			});

			if (error) {
				message = error.message ?? 'Could not start GitHub sign-in.';
			}
		} catch {
			message = 'Could not reach Task Note. Try again.';
		} finally {
			pending = false;
		}
	}
</script>

<svelte:head>
	<title>Task Note</title>
</svelte:head>

<main class="cover">
	<section class="stack">
		<h1>Task Note</h1>
		<div class="rules">
			<h2>Rules of Task Note</h2>
			<ol>
				<li>Only those who sign in with GitHub may write in this notebook.</li>
				<li>A task written under a category is filed under that category.</li>
				<li>A task marked as done leaves the active list and is recorded under Completed.</li>
			</ol>
		</div>
		<button type="button" onclick={signIn} disabled={pending}>
			{pending ? 'Opening GitHub…' : 'Continue with GitHub'}
		</button>
		{#if message}
			<p role="alert">{message}</p>
		{/if}
	</section>
</main>

<style>
	.cover {
		display: grid;
		min-height: 100svh;
		place-items: center;
		padding: clamp(0.85rem, 5vw, 4rem);
	}
	section {
		width: min(100%, 32rem);
		padding: clamp(1.25rem, 6vw, 3.25rem);
		border: 1px solid #59444a;
		border-inline-start: clamp(0.5rem, 2vw, 1.1rem) solid var(--wine);
		border-radius: 0.25rem;
		background: #191518;
		box-shadow: 0 26px 60px #0a080ac2;
		gap: 1.5rem;
	}
	h1 {
		font-size: clamp(3.5rem, 12vw, 6.5rem);
		text-align: center;
	}
	.rules {
		border-block: 1px solid #59444a;
		padding-block: 1.15rem;
	}
	ol {
		margin: 0.65rem 0 0;
		padding-inline-start: 1.4rem;
	}
	li + li {
		margin-top: 0.4rem;
	}
	button {
		width: 100%;
	}
</style>
