import { building } from '$app/env';
import type { Handle } from '@sveltejs/kit/hooks';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { auth } from './lib/server/auth.js';

export const handle: Handle = ({ event, resolve }) => {
	return svelteKitHandler({ event, resolve, auth, building });
};