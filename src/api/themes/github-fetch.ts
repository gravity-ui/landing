import {Agent, fetch as undiciFetch} from 'undici';

// From the production network about half of the connections to GitHub hang before the TLS
// handshake completes, while a healthy one opens in tens of milliseconds. A hung connection is
// therefore given up quickly and opened again instead of waiting for the default 10 seconds.
const CONNECT_TIMEOUT = 3000;
const CONNECT_ATTEMPTS = 6;

// Errors of opening a connection: the request has not reached GitHub, so repeating it is safe
// for any method.
const CONNECT_ERROR_CODES = new Set([
    'UND_ERR_CONNECT_TIMEOUT',
    'ECONNREFUSED',
    'ENOTFOUND',
    'EAI_AGAIN',
    'ENETUNREACH',
    'EHOSTUNREACH',
]);

function isConnectError(error: unknown) {
    const cause = error instanceof Error ? error.cause : undefined;
    const code = cause instanceof Error ? (cause as NodeJS.ErrnoException).code : undefined;
    return code !== undefined && CONNECT_ERROR_CODES.has(code);
}

export function withConnectRetry(request: typeof fetch, attempts = CONNECT_ATTEMPTS): typeof fetch {
    return async (input, init) => {
        for (let attempt = 1; ; attempt++) {
            try {
                return await request(input, init);
            } catch (error) {
                if (attempt >= attempts || !isConnectError(error)) throw error;
            }
        }
    };
}

// One pool for all GitHub requests of theme submission: an open connection is reused by the
// following requests, so most of them need no new connection at all.
const dispatcher = new Agent({connect: {timeout: CONNECT_TIMEOUT}});

// The responses of undici and of the global fetch are the same objects at run time; only their
// type declarations differ.
const githubFetch = ((input: Parameters<typeof undiciFetch>[0], init?: RequestInit) =>
    undiciFetch(input, {
        ...(init as Parameters<typeof undiciFetch>[1]),
        dispatcher,
    })) as unknown as typeof fetch;

export const fetchWithConnectRetry = withConnectRetry(githubFetch);
