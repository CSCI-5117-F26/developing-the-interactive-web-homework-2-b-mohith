import { db } from './db.js';

export const categories = db.collection<{
	userId: string;
	name: string;
}>('categories');