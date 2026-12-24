# MAVRIC image pilot

Inactive preview. No provider call is possible from the shipped UI until an operator configures the service. The public Studio stays unchanged.

Run node test.mjs for offline checks. A real output URL and MIME type still need verification with a funded provider account. Verify the exact image CDN hostname before adjusting the allowlist. Keep redirects disabled and avoid forwarding API credentials to the CDN.

Deploy server.mjs with provider.mjs on a single persistent Node 24 host behind a rate-limited HTTPS reverse proxy. Forward POST and OPTIONS at /generate. Allow over 160 seconds for generation. Keep MAGNIFIC_KEY in a server secret store. Create a private persistent DATA_DIR outside the web root. Set APPROVED_CODES to a comma-separated set of SHA-256 hex digests of random single-use tokens (32 random bytes encoded as base64url). Each token permits one generation attempt, even if the request times out. Set provider spending limits before issuing tokens. Never store tokens, prompts or keys in GitHub or logs.

Set only the proxy URL in index.html for a pilot. Use mount(root, endpoint, languageIndex) from client.mjs for the website and app after validation. 0 Swahili, 1 English, 2 French. This pilot requires a single-use token. Public anonymous access needs a separate approved spending and abuse-control policy.
