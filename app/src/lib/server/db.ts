import { MONGODB_DB_NAME, MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';

export const mongoClient = new MongoClient(MONGODB_URI);
export const db = mongoClient.db(MONGODB_DB_NAME);