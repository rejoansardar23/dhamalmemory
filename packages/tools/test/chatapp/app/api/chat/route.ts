import { withSupermemory } from "@supermemory/tools/ai-sdk"
import { convertToModelMessages, gateway, streamText, type UIMessage } from "ai"

export async function POST(req: Request) {
	const apiKey = process.env.SUPERMEMORY_API_KEY
	if (!apiKey) {
		return new Response("Supermemory API key is required", { status: 503 })
	}

	const { messages }: { messages: UIMessage[] } = await req.json()
	const model = withSupermemory(gateway("google/gemini-2.5-flash"), {
		containerTag: "user-1",
		customId: "chat-session",
		apiKey,
		mode: "full",
		addMemory: "always",
		baseUrl: process.env.SUPERMEMORY_BASE_URL,
	})

	return streamText({
		model,
		system: "You are a helpful assistant.",
		messages: await convertToModelMessages(messages),
	}).toUIMessageStreamResponse()
}
