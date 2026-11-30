import path from "node:path"
import { createRequire } from "node:module"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, type WxtViteConfig } from "wxt"

const require = createRequire(import.meta.url)
const spaceGroteskPath = "fonts/space-grotesk.woff2"

function reactPackageRoot(pkg: "react" | "react-dom"): string {
	return path.dirname(require.resolve(`${pkg}/package.json`))
}

// See https://wxt.dev/api/config.html
export default defineConfig({
	modules: ["@wxt-dev/module-react"],
	vite: () =>
		({
			plugins: [tailwindcss()],
			resolve: {
				dedupe: ["react", "react-dom"],
				alias: {
					react: reactPackageRoot("react"),
					"react-dom": reactPackageRoot("react-dom"),
				},
			},
			optimizeDeps: {
				include: ["react", "react-dom", "@tanstack/react-query"],
			},
		}) as WxtViteConfig,
	hooks: {
		"prepare:publicPaths": (_wxt, paths) => {
			paths.push(spaceGroteskPath)
		},
		"build:publicAssets": (_wxt, files) => {
			files.push(
				{
					absoluteSrc: require.resolve(
						"@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
					),
					relativeDest: spaceGroteskPath,
				},
				{
					absoluteSrc: require.resolve(
						"@fontsource-variable/space-grotesk/LICENSE",
					),
					relativeDest: "fonts/Space-Grotesk-OFL.txt",
				},
			)
		},
	},
	manifest: {
		name: "supermemory",
		homepage_url: "https://supermemory.ai",
		version: "6.1.3",
		permissions: ["storage", "activeTab", "webRequest", "tabs"],
		host_permissions: [
			"*://x.com/*",
			"*://twitter.com/*",
			"*://supermemory.ai/*",
			"*://api.supermemory.ai/*",
			"*://chatgpt.com/*",
			"*://chat.openai.com/*",
			"*://grok.com/*",
			"*://*.grok.com/*",
			"*://x.ai/*",
			"*://*.x.ai/*",
			"*://claude.ai/*",
			"*://gemini.google.com/*",
			"*://t3.chat/*",
			"https://*.posthog.com/*",
		],
		web_accessible_resources: [
			{
				resources: ["new_logo.png", spaceGroteskPath],
				matches: ["<all_urls>"],
			},
		],
	},
	webExt: {
		chromiumArgs: ["--user-data-dir=./.wxt/chrome-data"],
	},
})
