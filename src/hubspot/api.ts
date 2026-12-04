/* HubSpot's API, as one function: a method, a path and a body in, the JSON answer out. The app's
   function makes it with its token; the tests pass a fake. */

export type Method = "GET" | "POST" | "PATCH" | "DELETE";

export type HubSpotApi = (method: Method, path: string, body?: unknown) => Promise<unknown>;

/** An answer that is not 2xx: its status and what HubSpot said. */
export class HubSpotError extends Error {
  readonly status: number;
  readonly body: unknown;
  constructor(status: number, body: unknown, path: string) {
    const said =
      typeof body === "object" && body !== null && "message" in body
        ? String((body as { message: unknown }).message)
        : typeof body === "string"
          ? body
          : "";
    super(`HubSpot answered ${status} to ${path}${said ? `: ${said}` : ""}`);
    this.status = status;
    this.body = body;
  }
}

export const isNotFound = (error: unknown) => error instanceof HubSpotError && error.status === 404;

export function makeApi(
  token: string,
  fetchFn: typeof fetch = fetch,
  base = "https://api.hubapi.com",
): HubSpotApi {
  return async (method, path, body) => {
    const response = await fetchFn(`${base}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await response.text();
    let parsed: unknown = text;
    try {
      parsed = text ? JSON.parse(text) : undefined;
    } catch {
      /* Not JSON: keep the text, for the error */
    }
    if (!response.ok) throw new HubSpotError(response.status, parsed, path);
    return parsed;
  };
}
