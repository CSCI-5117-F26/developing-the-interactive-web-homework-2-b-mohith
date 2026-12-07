import { db } from './db.js';
import { error } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';

export const categories = db.collection<{
	userId: string;
	name: string;
}>('categories');
export async function getCategoryFilter(userId: string, category: string | undefined) {
	if (category === undefined) {
		return null;
	}

	if (!/^[0-9a-f]{24}$/i.test(category)) {
		error(404, 'Category not found');
	}

	const match = await categories.findOne({
		_id: new ObjectId(category),
		userId
	});

	if (!match) {
		error(404, 'Category not found');
	}

	return match;
}