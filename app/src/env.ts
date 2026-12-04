import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {},
	MONGODB_DB_NAME: {},
	BETTER_AUTH_URL: {},
	BETTER_AUTH_SECRET: {},
	GITHUB_CLIENT_ID: {},
	GITHUB_CLIENT_SECRET: {}
});