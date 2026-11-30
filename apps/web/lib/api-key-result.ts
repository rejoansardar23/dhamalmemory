export function extractCreatedKey(result: unknown): string {
	if (!result || typeof result !== "object") {
		throw new Error("API key missing from response")
	}
	const r = result as {
		key?: string
		data?: { key?: string }
		error?: { message?: string }
	}
	if (r.error?.message) throw new Error(r.error.message)
	const key = r.key ?? r.data?.key
	if (typeof key !== "string" || !key) {
		throw new Error("API key missing from response")
	}
	return key
}
