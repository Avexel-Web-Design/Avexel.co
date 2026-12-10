import { defineConfig } from "cf/config";

export default defineConfig({
	accountId: "e87627256aa02e9a62b363bea9fabd33",
	worker: {
		name: "avexel",
		compatibilityDate: "2026-04-21",
		compatibilityFlags: [
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		assets: {
			notFoundHandling: "404-page",
		},
	},
});
