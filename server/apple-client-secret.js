const LIFETIME_SECONDS = 60 * 60;
const RENEW_BEFORE_SECONDS = 10 * 60;
const P256 = { name: "ECDSA", namedCurve: "P-256" };

const base64url = (data) => Buffer.from(data).toString("base64url");

let kept = { secret: "", expiresAt: 0 };

const sign = async ({ APPLE_CLIENT_ID, APPLE_TEAM_ID, APPLE_KEY_ID, APPLE_PRIVATE_KEY }, iat, exp) => {
	const header = { alg: "ES256", kid: APPLE_KEY_ID };
	const claims = { iss: APPLE_TEAM_ID, iat, exp, aud: "https://appleid.apple.com", sub: APPLE_CLIENT_ID };
	const signed = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claims))}`;
	const der = Buffer.from(APPLE_PRIVATE_KEY.replace(/-----[^-]+-----|\\n|\s/g, ""), "base64");
	const key = await crypto.subtle.importKey("pkcs8", der, P256, false, ["sign"]);
	const signature = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, Buffer.from(signed));
	return `${signed}.${base64url(signature)}`;
};

export const appleClientSecret = async (env) => {
	if (!env.APPLE_PRIVATE_KEY) return "";
	const now = Math.floor(Date.now() / 1000);
	if (kept.expiresAt - now < RENEW_BEFORE_SECONDS) {
		const expiresAt = now + LIFETIME_SECONDS;
		try {
			kept = { secret: await sign(env, now, expiresAt), expiresAt };
		} catch (error) {
			console.error(`apple: the private key can't sign: ${error.message}`);
			return "";
		}
	}
	return kept.secret;
};
