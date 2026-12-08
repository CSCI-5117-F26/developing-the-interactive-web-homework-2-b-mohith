<script lang="ts">
	import { page } from '$app/state';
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
		<a href="/todos" aria-current={page.route.id === '/todos/[[category]]' ? 'page' : undefined}>
			Active
		</a>
		<a href="/done" aria-current={page.route.id === '/done/[[category]]' ? 'page' : undefined}>
			Completed
		</a>
	</nav>

	<button class="secondary" type="button" onclick={logOut} disabled={signingOut}>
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
		gap: 0.45rem 1.25rem;
		padding: 0.65rem var(--panel-padding);
		border: 1px solid #59444a;
		border-radius: 0.25rem;
		background: #191518;
	}
	strong {
		font-size: 1.75rem;
		font-weight: 400;
		line-height: 1.1;
	}
	nav {
		display: flex;
		flex: 1 1 auto;
		flex-wrap: wrap;
		gap: 0.25rem 0.5rem;
	}
	a {
		padding: 0.35rem 0.55rem;
		border-radius: 0.2rem;
	}
	a:hover,
	a[aria-current='page'] {
		background: var(--wine-dark);
	}
</style>
