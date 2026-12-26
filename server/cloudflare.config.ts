import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
	worker: {
		name: "cchat",
		compatibilityDate: "2026-12-22",
		entrypoint: "./build/worker.js",
		env: {
			DB: bindings.d1({ name: "cchat", id: "00000000-0000-4000-8000-000000000000" }),
			APP_ORIGIN: bindings.text(process.env.APP_ORIGIN ?? "http://localhost:5173"),
			GOOGLE_CLIENT_ID: bindings.secret(),
			GOOGLE_CLIENT_SECRET: bindings.secret(),
			...(process.env.CCHAT_DEV_SIGN_IN === "1" ? { DEV_SIGN_IN: bindings.text("1") } : {}),
		},
		exports: {
			Inbox: exports.durableObject({ storage: "sqlite" }),
		},
	},
});
