<script lang="ts">
    import TaskRow from '../../lib/components/TaskRow.svelte';
	import { authClient } from '../../lib/auth-client.js';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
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

<svelte:head>
	<title>Active tasks | Task Note</title>
</svelte:head>

<main>
	<header>
		<strong>Task Note</strong>
		<button type="button" onclick={logOut} disabled={signingOut}>
			{signingOut ? 'Logging out…' : 'Log out'}
		</button>
	</header>

	{#if logoutError}
		<p role="alert">{logoutError}</p>
	{/if}

	<section>
		<h1>Active tasks</h1>
		<a href="/done">View completed tasks</a>

		<form method="POST">
			<label for="task-text">New task</label>
			<textarea id="task-text" name="text" rows="2" required></textarea>
			<button type="submit">Add task</button>
		</form>

		{#if form?.message}
			<p role="alert">{form.message}</p>
		{/if}

		{#if data.todos.length}
			<ul>
				{#each data.todos as todo (todo.id)}
					<TaskRow id={todo.id} text={todo.text} />
				{/each}
			</ul>
		{:else}
			<p>No active tasks yet.</p>
		{/if}
	</section>
</main>

<style>
	main {
		max-width: 44rem;
		margin: 2rem auto;
		padding: 0 1rem;
		color: #211b18;
	}

	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1rem;
		padding: 1rem 1.5rem;
		background: #151313;
		color: #f3ebd7;
	}

	section {
		padding: 1.5rem;
		border-left: 0.35rem solid #7b2636;
		background: #f3ebd7;
	}

	h1 {
		margin: 0 0 1rem;
		font-family: Georgia, serif;
	}

	form {
		display: grid;
		gap: 0.5rem;
	}

	textarea {
		padding: 0.6rem;
		font: inherit;
		resize: vertical;
	}

	button {
		justify-self: start;
		border: 0;
		border-radius: 0.25rem;
		padding: 0.6rem 0.9rem;
		background: #7b2636;
		color: white;
		font: inherit;
		cursor: pointer;
	}

	ul {
		padding: 0;
		list-style: none;
	}

	ul {
		overflow: hidden;
		padding: 0.75rem 0;
		border-bottom: 1px solid #cbbfa9;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>