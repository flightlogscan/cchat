import worker, { Inbox } from "./build/worker.js";
import { appleClientSecret } from "./apple-client-secret.js";

export { Inbox };

export default {
	fetch: async (request, env, ctx) =>
		worker.fetch(request, { ...env, APPLE_CLIENT_SECRET: await appleClientSecret(env) }, ctx),
};
