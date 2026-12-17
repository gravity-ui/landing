// Errors of opening a connection: the request has not reached GitHub, so repeating it is safe
// for any method. Connections from the production network to api.github.com time out now and then.
const CONNECT_ERROR_CODES = new Set([
    'UND_ERR_CONNECT_TIMEOUT',
    'ECONNREFUSED',
    'ENOTFOUND',
    'EAI_AGAIN',
    'ENETUNREACH',
    'EHOSTUNREACH',
]);
const CONNECT_ATTEMPTS = 3;

function isConnectError(error: unknown) {
    const cause = error instanceof Error ? error.cause : undefined;
    const code = cause instanceof Error ? (cause as NodeJS.ErrnoException).code : undefined;
    return code !== undefined && CONNECT_ERROR_CODES.has(code);
}

export const fetchWithConnectRetry: typeof fetch = async (input, init) => {
    for (let attempt = 1; ; attempt++) {
        try {
            return await fetch(input, init);
        } catch (error) {
            if (attempt === CONNECT_ATTEMPTS || !isConnectError(error)) throw error;
        }
    }
};
