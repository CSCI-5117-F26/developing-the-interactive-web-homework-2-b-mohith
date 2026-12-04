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
    <link href="https://fonts.cdnfonts.com/css/death-note-font" rel="stylesheet">
</svelte:head>

<main>
	<section>
		<h1>Task Note</h1>
        <p>Welcome to Task Note!, Please read the following rules before proceeding.</p>
        <h3>Rules of Task Note</h3>
        <ol>
            <li>You can only add tasks if you are signed in.</li>
            <li>Tasks will be saved automatically.</li>
            <li>You can edit or delete tasks at any time.</li>
        </ol>
        <button type="button" onclick={signIn} disabled={pending}>
			{pending ? 'Opening GitHub…' : 'Continue with GitHub'}
		</button>

		{#if message}
			<p role="alert">{message}</p>
		{/if}
	</section>
</main>

<style>
@import url('https://fonts.cdnfonts.com/css/death-note-font');
	main {
		display: grid;
		min-height: 100vh;
		place-items: center;
		background: #202020;
		color: #f3ebd7;
	}

	section {
		width: min(30rem, 90vw);
        height: min(45rem, 90vh);
		box-sizing: border-box;
		padding: 4rem 2rem;
		border: 1px solid #45403b;
		border-left: 3rem solid #7b2636;
		border-radius: 0.25rem;
		background: #111;
		text-align: center;
	}

	h1,h2,h3,p,li {
		margin: 0 0 2rem;
		font-family: 'Death Note Font', sans-serif;
                                                
	}
    

	button {
		padding: 0.75rem 1rem;
		border: 1px solid #d1c6b4;
		border-radius: 0.25rem;
		background: #f3ebd7;
		color: #111;
		font-family: 'Death Note Font', sans-serif;
		cursor: pointer;
	}

	button:disabled {
		opacity: 0.7;
		cursor: wait;
	}
</style>