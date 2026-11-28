import { OpenAI } from "openai"
import { withSupermemory } from "@supermemory/tools/openai"

export const runtime = "nodejs"

export async function POST(req: Request) {
	const openaiApiKey = process.env.OPENAI_API_KEY
	const supermemoryApiKey = process.env.SUPERMEMORY_API_KEY
	if (!openaiApiKey || !supermemoryApiKey) {
		return Response.json(
			{ error: "OpenAI and Supermemory API keys are required" },
			{ status: 503 },
		)
	}

	const { messages, conversationId } = (await req.json()) as {
		messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[]
		conversationId: string
	}

	const openai = new OpenAI({
		apiKey: openaiApiKey,
	})

	const openaiWithSupermemory = withSupermemory(openai, {
		apiKey: supermemoryApiKey,
		containerTag: "user-123",
		customId: conversationId,
		mode: "full",
		addMemory: "always",
		verbose: true,
		baseUrl: process.env.SUPERMEMORY_BASE_URL,
	})

	const completion = await openaiWithSupermemory.chat.completions.create({
		model: "gpt-4o-mini",
		messages,
	})

	const message = completion.choices?.[0]?.message
	return Response.json({ message, usage: completion.usage })
}
