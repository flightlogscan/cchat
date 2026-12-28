import assert from "node:assert/strict";
import { generateKeyPairSync, verify } from "node:crypto";
import { test } from "node:test";
import { appleClientSecret } from "../apple-client-secret.js";

const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
const pem = privateKey.export({ type: "pkcs8", format: "pem" });
const env = { APPLE_CLIENT_ID: "test.crapchat.web", APPLE_TEAM_ID: "TEAM", APPLE_KEY_ID: "KEY", APPLE_PRIVATE_KEY: pem };
const decode = (part) => JSON.parse(Buffer.from(part, "base64url"));

test("Apple can check who signed the secret, and it's renewed before it runs out", async (t) => {
	t.mock.timers.enable({ apis: ["Date"], now: 1_800_000_000_000 });
	assert.equal(await appleClientSecret({}), "");

	const secret = await appleClientSecret(env);
	const [header, claims, signature] = secret.split(".");
	const key = { key: publicKey, dsaEncoding: "ieee-p1363" };
	assert.ok(verify("sha256", `${header}.${claims}`, key, Buffer.from(signature, "base64url")));
	assert.deepEqual(decode(header), { alg: "ES256", kid: "KEY" });
	const { iat, exp, ...who } = decode(claims);
	assert.deepEqual(who, { iss: "TEAM", aud: "https://appleid.apple.com", sub: "test.crapchat.web" });
	assert.equal(iat, 1_800_000_000);

	t.mock.timers.tick((exp - iat) * 1000 - 1000);
	const oneLine = { ...env, APPLE_PRIVATE_KEY: pem.replaceAll("\n", "\\n") };
	const renewed = decode((await appleClientSecret(oneLine)).split(".")[1]);
	assert.ok(renewed.exp > exp);
});
