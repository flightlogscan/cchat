import { bindings, defineConfig, exports } from "cf/config";

export default defineConfig({
	accountId: "f33b7d1057010d23b86c77007dbd6d05",
	worker: {
		name: "cchat",
		compatibilityDate: "2026-12-22",
		entrypoint: "./worker.js",
		env: {
			DB: bindings.d1({ name: "cchat", id: "fee3b438-fe76-4cb8-9803-75929a47c21b" }),
			APP_ORIGIN: bindings.text(process.env.APP_ORIGIN ?? "http://localhost:5173"),
			APPLE_CLIENT_ID: bindings.secret(),
			APPLE_TEAM_ID: bindings.secret(),
			APPLE_KEY_ID: bindings.secret(),
			APPLE_PRIVATE_KEY: bindings.secret(),
			GOOGLE_CLIENT_ID: bindings.secret(),
			GOOGLE_CLIENT_SECRET: bindings.secret(),
			...(process.env.CCHAT_DEV_SIGN_IN === "1" ? { DEV_SIGN_IN: bindings.text("1") } : {}),
		},
		exports: {
			Inbox: exports.durableObject({ storage: "sqlite" }),
		},
	},
});
