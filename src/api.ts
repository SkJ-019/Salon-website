/** An error from our API. status 0 means the server couldn't be reached. */
export class ApiError extends Error {
  readonly status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

/** Calls our own API and returns its JSON, or throws an ApiError */
export async function api<T>(path: string, options: { method?: string; body?: unknown; signal?: AbortSignal } = {}) {
  let response: Response
  try {
    response = await fetch(path, {
      method: options.method,
      signal: options.signal,
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
      body: options.body ? JSON.stringify(options.body) : undefined,
    })
  } catch (error) {
    if (options.signal?.aborted) throw error
    throw new ApiError(0, 'Couldn’t reach the server')
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || data === null) throw new ApiError(response.status, data?.error ?? 'Something went wrong')
  return data as T
}
