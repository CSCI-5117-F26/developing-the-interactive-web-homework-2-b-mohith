import { redirect } from '@sveltejs/kit';
import { auth } from '../../lib/server/auth.js';
import { db } from '../../lib/server/db.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ request }) => {
	const session = await auth.api.getSession({ headers: request.headers });

	if (!session) {
		redirect(303, '/');
	}

	const completed = await db
		.collection<{ userId: string; text: string; done: boolean }>('todos')
		.find({ userId: session.user.id, done: true })
		.sort({ createdAt: -1, _id: -1 })
		.toArray();

	return {
		todos: completed.map((todo) => ({
			id: todo._id.toHexString(),
			text: todo.text
		}))
	};
};