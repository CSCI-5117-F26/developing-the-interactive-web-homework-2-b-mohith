import { fail, redirect } from '@sveltejs/kit';
import type { ObjectId } from 'mongodb';
import { auth } from '../../lib/server/auth.js';
import { db } from '../../lib/server/db.js';
import type { Actions, PageServerLoad } from './$types';

type Todo = {
	userId: string;
	text: string;
	done: boolean;
	categoryId: ObjectId | null;
	createdAt: Date;
};

const todos = db.collection<Todo>('todos');

async function requireUser(request: Request) {
	const session = await auth.api.getSession({ headers: request.headers });

	if (!session) {
		redirect(303, '/');
	}

	return session.user;
}

export const load: PageServerLoad = async ({ request }) => {
	const user = await requireUser(request);
	const activeTodos = await todos
		.find({ userId: user.id, done: false })
		.sort({ createdAt: -1, _id: -1 })
		.toArray();

	return {
		todos: activeTodos.map((todo) => ({
			id: todo._id.toHexString(),
			text: todo.text
		}))
	};
};

export const actions = {
	default: async ({ request }) => {
		const user = await requireUser(request);
		const formData = await request.formData();
		const value = formData.get('text');
		const text = typeof value === 'string' ? value.trim() : '';

		if (!text) {
			return fail(400, { message: 'Enter a task before adding it.' });
		}

		await todos.insertOne({
			userId: user.id,
			text,
			done: false,
			categoryId: null,
			createdAt: new Date()
		});

		redirect(303, '/todos');
	}
} satisfies Actions;