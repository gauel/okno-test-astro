import { defineConfig } from "astro/config"
import svelte from "@astrojs/svelte"
import tailwindcss from "@tailwindcss/vite"
import { okno } from "okno/vite"

export default defineConfig({
	integrations: [svelte()],
	devToolbar: { enabled: false },
	vite: {
		// Always use backend for authentication
		// Dev mode: backend reads from local filesystem (DEV_MODE=true in .env)
		// Production: backend reads from GitHub API
		plugins: [okno({ apiUrl: "https://staging.api.okno.build" }), tailwindcss()],
	},
})
