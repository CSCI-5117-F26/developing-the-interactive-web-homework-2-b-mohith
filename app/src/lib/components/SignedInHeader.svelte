<script lang="ts">
	import { authClient } from '../auth-client.js';

	let signingOut = $state(false);
	let logoutError = $state('');

	async function logOut() {
		signingOut = true;
		logoutError = '';

		try {
			const { error } = await authClient.signOut();

			if (error) {
				logoutError = error.message ?? 'Could not log out. Try again.';
				return;
			}

			window.location.assign('/');
		} catch {
			logoutError = 'Could not log out. Try again.';
		} finally {
			signingOut = false;
		}
	}
</script>

<header>
	<strong>Task Note</strong>

	<nav aria-label="Task navigation">
		<a href="/todos">Active</a>
		<a href="/done">Completed</a>
	</nav>

	<button type="button" onclick={logOut} disabled={signingOut}>
		{signingOut ? 'Logging out…' : 'Log out'}
	</button>
</header>

{#if logoutError}
	<p role="alert">{logoutError}</p>
{/if}

<style>
	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.25rem;
		padding: 1rem 1.5rem;
		background: #151313;
		color: #f3ebd7;
	}

	strong {
		font-family: Georgia, serif;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	a {
		color: inherit;
		text-underline-offset: 0.25em;
	}

	button {
		border: 0;
		border-radius: 0.25rem;
		padding: 0.6rem 0.9rem;
		background: #7b2636;
		color: white;
		font: inherit;
		cursor: pointer;
	}

	button:disabled {
		opacity: 0.7;
		cursor: wait;
	}
</style>