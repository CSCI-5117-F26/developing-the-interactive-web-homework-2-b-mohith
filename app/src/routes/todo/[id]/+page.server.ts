import { error, fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { auth } from '../../../lib/server/auth.js';
import { db } from '../../../lib/server/db.js';
import type { Actions, PageServerLoad } from './$types.js';
import { categories } from '../../../lib/server/categories.js';

const todos = db.collection<{ userId: string; text: string; done: boolean;categoryId: ObjectId | null; }>('todos');

async function taskFilter(request: Request, id: string) {
	const session = await auth.api.getSession({ headers: request.headers });

	if (!session) {
		redirect(303, '/');
	}

	if (!/^[0-9a-f]{24}$/i.test(id)) {
		error(404, 'Task not found');
	}

	return { _id: new ObjectId(id), userId: session.user.id };
}

export const load: PageServerLoad = async ({ request, params }) => {
	const filter = await taskFilter(request, params.id);
	const todo = await todos.findOne(filter);

	if (!todo) {
		error(404, 'Task not found');
	}

	const userCategories = await categories
	.find({ userId: filter.userId })
	.sort({ name: 1, _id: 1 })
	.toArray();

const categoryOptions = userCategories.map((category) => ({
	id: category._id.toHexString(),
	name: category.name
}));

const savedCategoryId = todo.categoryId?.toHexString();

return {
	text: todo.text,
	done: todo.done,
	categories: categoryOptions,
	categoryId: categoryOptions.find((category) => category.id === savedCategoryId)?.id ?? ''
};
};

export const actions = {
	save: async ({ request, params }) => {
		const filter = await taskFilter(request, params.id);
		const formData = await request.formData();
		const value = formData.get('text');
		const text = typeof value === 'string' ? value.trim() : '';

		if (!text) {
			return fail(400, { message: 'Enter some text before saving.' });
		}

	const categoryValue = formData.get('categoryId');

if (
	typeof categoryValue !== 'string' ||
	(categoryValue !== '' && !/^[0-9a-f]{24}$/i.test(categoryValue))
) {
	return fail(400, { message: 'Choose a valid category.' });
}

let categoryId: ObjectId | null = null;

if (categoryValue !== '') {
	const category = await categories.findOne({
		_id: new ObjectId(categoryValue),
		userId: filter.userId
	});

	if (!category) {
		return fail(400, { message: 'That category is no longer available.' });
	}

	categoryId = category._id;
}

const result = await todos.updateOne(filter, {
	$set: { text, categoryId }
});

		if (result.matchedCount === 0) {
			error(404, 'Task not found');
		}

		redirect(303, '/todos');
	},
	complete: async ({ request, params }) => {
	const filter = await taskFilter(request, params.id);
	const result = await todos.updateOne(filter, { $set: { done: true } });

	if (result.matchedCount === 0) {
		error(404, 'Task not found');
	}

	redirect(303, '/todos');
}
} satisfies Actions;