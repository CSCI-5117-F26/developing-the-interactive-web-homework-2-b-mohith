import { redirect } from '@sveltejs/kit';
import { auth } from '../../../lib/server/auth.js';
import { categories, getCategoryFilter } from '../../../lib/server/categories.js';
import { db } from '../../../lib/server/db.js';
import type { PageServerLoad } from './$types.js';

export const load: PageServerLoad = async ({ request, params }) => {
	const session = await auth.api.getSession({ headers: request.headers });

	if (!session) {
		redirect(303, '/');
	}

	const category = await getCategoryFilter(session.user.id, params.category);

	const userCategories = await categories
		.find({ userId: session.user.id })
		.sort({ name: 1, _id: 1 })
		.toArray();

	const completed = await db
		.collection<{ userId: string; text: string; done: boolean }>('todos')
		.find({
			userId: session.user.id,
			done: true,
			...(category ? { categoryId: category._id } : {})
		})
		.sort({ createdAt: -1, _id: -1 })
		.toArray();

	return {
		selectedCategory: category ? { id: category._id.toHexString(), name: category.name } : null,
		categories: userCategories.map((category) => ({
			id: category._id.toHexString(),
			name: category.name
		})),
		todos: completed.map((todo) => ({
			id: todo._id.toHexString(),
			text: todo.text
		}))
	};
};
