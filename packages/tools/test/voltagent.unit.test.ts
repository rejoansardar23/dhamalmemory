import { afterEach, describe, expect, it, vi } from "vitest"
import { createSupermemoryHooks } from "../src/voltagent"

describe("VoltAgent memory context", () => {
	afterEach(() => vi.unstubAllGlobals())

	it("replaces prior SDK context in the prepared system message", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue({
				ok: true,
				json: async () => ({
					profile: { static: [{ memory: "Fresh profile fact" }], dynamic: [] },
					searchResults: { results: [] },
				}),
			}),
		)
		const hooks = createSupermemoryHooks("user-a", {
			customId: "conversation-a",
			apiKey: "sm_test_key",
			mode: "profile",
			addMemory: "never",
		})

		const args = {
			agent: { name: "test-agent" },
			rawMessages: [
				{
					id: "user",
					role: "user",
					parts: [{ type: "text", text: "Remember me" }],
				},
			],
			messages: [
				{
					id: "system",
					role: "system",
					parts: [
						{
							type: "text",
							text: 'Be helpful.\n\n<supermemory context="user-memories" readonly>\nStale profile fact\n</supermemory>',
						},
					],
				},
			],
		} as unknown as Parameters<NonNullable<typeof hooks.onPrepareMessages>>[0]
		const result = await hooks.onPrepareMessages?.(args)

		const content =
			result?.messages?.[0]?.parts
				.filter((part) => part.type === "text")
				.map((part) => part.text)
				.join("") ?? ""
		expect(content).toContain("Be helpful.")
		expect(content).toContain("Fresh profile fact")
		expect(content).not.toContain("Stale profile fact")
		expect(
			content.match(/<supermemory context="user-memories" readonly>/g),
		).toHaveLength(1)
	})
})
