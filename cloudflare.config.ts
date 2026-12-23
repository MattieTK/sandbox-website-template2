import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "sandbox-website-template2",
		compatibilityDate: "2025-10-08",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "./src/api/index.ts",
		observability: {
			enabled: true,
		},
		// Static assets come from the Vite client build (dist/client).
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: ["/api/*"],
		},
		env: {
			// D1 migrations live in src/api/migrations (drizzle-kit output).
			// Apply them with `cf d1 migrations apply <id> --dir src/api/migrations`.
			DB: bindings.d1({
				name: "sandbox-website-template",
				id: "19d3e588-a7b6-4499-b4b8-97874afce348",
			}),
			BUCKET: bindings.r2({
				name: "sandbox-website-template",
			}),
		},
	},
});
