import { cloudflare } from "@cloudflare/vite-plugin";
import { artery } from "artery-workers/vite";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [artery(), cloudflare()],
	publicDir: "../web/dist",
	server: { port: 8787, strictPort: true },
});
