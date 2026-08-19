import { defineConfig } from 'vitest/config'

export default defineConfig({
	base: '/wikipedia-viewer/',
	build: {
		outDir: 'dist',
		emptyOutDir: true,
	},
	test: {
		globals: true,
		environment: 'jsdom',
		coverage: {
			provider: 'istanbul',
			reporter: ['text', 'html'],
		},
	},
})
