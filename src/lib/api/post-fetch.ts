export type PostsApiErrorKind = "network" | "http" | "invalid-json" | "invalid-response";

const ERROR_MESSAGES: Record<PostsApiErrorKind, string> = {
  network: "Posts API network request failed.",
  http: "Posts API request failed.",
  "invalid-json": "Posts API returned invalid JSON.",
  "invalid-response": "Posts API returned an invalid response.",
};

export class PostsApiError extends Error {
  readonly kind: PostsApiErrorKind;
  readonly status?: number;

  constructor(kind: PostsApiErrorKind, status?: number, options?: ErrorOptions) {
    super(
      kind === "http" && status !== undefined
        ? `${ERROR_MESSAGES[kind]} HTTP ${status}.`
        : ERROR_MESSAGES[kind],
      options
    );
    this.name = "PostsApiError";
    this.kind = kind;
    this.status = status;
  }
}

export type RuntimeValidator<T> = (value: unknown) => value is T;

export async function fetchValidatedJson<T>(
  url: string,
  validate: RuntimeValidator<T>,
  options: RequestInit
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new PostsApiError("network", undefined, { cause: error });
  }

  if (!response.ok) {
    throw new PostsApiError("http", response.status);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    throw new PostsApiError("invalid-json", undefined, { cause: error });
  }

  if (!validate(payload)) {
    throw new PostsApiError("invalid-response");
  }

  return payload;
}
