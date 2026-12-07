import { fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { auth } from '../../../lib/server/auth.js';
import { db } from '../../../lib/server/db.js';
import type { Actions, PageServerLoad } from './$types.js';
import { categories, getCategoryFilter } from '../../../lib/server/categories.js';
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

export const load: PageServerLoad = async ({ request, params }) => {
	const user = await requireUser(request);
	const category = await getCategoryFilter(user.id, params.category);

	const userCategories = await categories
		.find({ userId: user.id })
		.sort({ name: 1, _id: 1 })
		.toArray();

	const activeTodos = await todos
		.find({
			userId: user.id,
			done: false,
			...(category ? { categoryId: category._id } : {})
		})
		.sort({ createdAt: -1, _id: -1 })
		.toArray();

	return {
		selectedCategory: category ? { id: category._id.toHexString(), name: category.name } : null,
		todos: activeTodos.map((todo) => ({
			id: todo._id.toHexString(),
			text: todo.text
		})),
		categories: userCategories.map((category) => ({
			id: category._id.toHexString(),
			name: category.name
		}))
	};
};
export const actions = {
	addTask: async ({ request, params }) => {
		const user = await requireUser(request);
		const category = await getCategoryFilter(user.id, params.category);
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
			categoryId: category?._id ?? null,
			createdAt: new Date()
		});

		redirect(303, category ? `/todos/${category._id.toHexString()}` : '/todos');
	},
	addCategory: async ({ request }) => {
		const user = await requireUser(request);
		const formData = await request.formData();
		const value = formData.get('name');
		const name = typeof value === 'string' ? value.trim() : '';

		if (!name) {
			return fail(400, { message: 'Enter a category name.' });
		}

		await categories.insertOne({ userId: user.id, name });
		redirect(303, '/todos');
	},

	deleteCategory: async ({ request }) => {
		const user = await requireUser(request);
		const formData = await request.formData();
		const id = formData.get('categoryId');

		if (typeof id !== 'string' || !/^[0-9a-f]{24}$/i.test(id)) {
			return fail(400, { message: 'Invalid category.' });
		}

		const result = await categories.deleteOne({
			_id: new ObjectId(id),
			userId: user.id
		});

		if (result.deletedCount === 0) {
			return fail(404, { message: 'Category not found.' });
		}

		redirect(303, '/todos');
	}
} satisfies Actions;
