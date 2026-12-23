const assert = require("node:assert/strict");
const { stripTypeScriptTypes } = require("node:module");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
async function run() {
  const cache = {};
  function source(name) {
    if (cache[name]) return cache[name];
    const js = stripTypeScriptTypes(
      fs.readFileSync(name + ".ts", "utf8"),
    ).replace(
      /from "([^"]+)"/g,
      (_, p) =>
        'from "' +
        (p.startsWith(".")
          ? source(path.resolve(path.dirname(name), p))
          : p.startsWith("node:")
            ? p
            : pathToFileURL(require.resolve(p)).href) +
        '"',
    );
    return (cache[name] =
      "data:text/javascript;base64," + Buffer.from(js).toString("base64"));
  }
  Object.assign(process.env, {
    RESEND_API_KEY: "mock",
    ENQUIRY_FROM: "Nobizara <agency@example.test>",
    ENQUIRY_TO: "inbox@example.test",
    TURNSTILE_SECRET_KEY: "mock-turnstile-secret",
    SANITY_PROJECT_ID: "mock",
  });
  let sentEmails = [];
  let fail = false;
  global.fetch = async (u, opts) => {
    const urlStr = String(u);
    if (urlStr === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      const params = new URLSearchParams(String(opts.body));
      const token = params.get("response");
      return Response.json(
        token === "valid-turnstile-token"
          ? { success: true }
          : { success: false, "error-codes": ["invalid-input-response"] },
      );
    }
    if (urlStr.startsWith("https://mock.api.sanity.io/"))
      return Response.json({
        result: [
          {
            slug: "integration-test",
            title: "Test",
            intro: "Hello",
            sections: [{ heading: "A", body: "B" }],
            service: "ai-video-ads",
          },
        ],
      });
    assert.equal(urlStr, "https://api.resend.com/emails");
    sentEmails.push(JSON.parse(opts.body));
    return fail
      ? Response.json(
          { message: "rejected", name: "validation_error" },
          { status: 422 },
        )
      : Response.json({ id: "test-id-" + sentEmails.length });
  };
  const { POST } = await import(source("app/api/enquiry/route"));
  const { articles, topic } = await import(source("app/editorial"));
  const {
    budgets,
    timing,
    authorityOptions,
    companySizes,
  } = await import(source("app/brief"));
  const submit = (email, turnstileToken = "valid-turnstile-token") => {
    const params = new URLSearchParams({
      services: '["enterprise-websites"]',
      dynamicAnswers: JSON.stringify({
        digital_stage: "Brand-new build from scratch",
        digital_scope: "Corporate / marketing website",
      }),
      industry: "Technology & SaaS",
      name: "QA Tester",
      role: "Head of Digital",
      authority: authorityOptions[0],
      company: "Example Corp",
      companySize: companySizes[2],
      email,
      phone: "+234 816 079 9990",
      goals:
        "Rebuild our corporate website to improve qualified enterprise leads and conversion speed.",
      country: "Nigeria",
      audience: "B2B procurement leaders in Nigeria",
      budget: budgets[2],
      timeline: timing[1],
      preference: "Email",
      consent: "on",
    });
    if (turnstileToken !== null) {
      params.set("cf-turnstile-response", turnstileToken);
    }
    return POST(
      new Request("http://localhost/api/enquiry", {
        method: "POST",
        body: params,
      }),
    );
  };

  const missingTokenRes = await submit("review@example.test", null);
  assert.equal(missingTokenRes.status, 400);
  assert.equal((await missingTokenRes.json()).field, "turnstile");

  const badTokenRes = await submit("review@example.test", "bad-token");
  assert.equal(badTokenRes.status, 403);
  assert.equal((await badTokenRes.json()).field, "turnstile");

  assert.equal((await submit("invalid")).status, 400);

  sentEmails = [];
  const okRes = await submit("review@example.test");
  assert.equal(okRes.status, 200);
  const okBody = await okRes.json();
  assert.equal(okBody.ok, true);
  assert.equal(okBody.confirmationSent, true);
  assert.equal(sentEmails.length, 2);

  const [adminEmail, clientEmail] = sentEmails;
  assert.deepEqual([adminEmail.to].flat(), ["inbox@example.test"]);
  assert.deepEqual([adminEmail.reply_to].flat(), ["review@example.test"]);
  assert(adminEmail.html.includes("nobizara-white.png"));
  assert(adminEmail.html.includes("Enterprise websites"));
  assert(adminEmail.html.includes("NBZ-"));
  assert(adminEmail.text.includes("Enterprise websites"));

  assert.deepEqual([clientEmail.to].flat(), ["review@example.test"]);
  assert.deepEqual([clientEmail.reply_to].flat(), ["inbox@example.test"]);
  assert(clientEmail.html.includes("We’ve received your brief, QA."));
  assert(clientEmail.text.includes("Hi QA,"));
  assert(clientEmail.html.includes("nobizara-white.png"));
  assert(clientEmail.html.includes("Enterprise websites"));
  assert(clientEmail.html.includes("wa.me/2348160799990"));

  assert.equal((await submit("review@example.test")).status, 429);
  fail = true;
  assert.equal((await submit("fail@example.test")).status, 502);

  const posts = await articles();
  assert.equal(
    topic(posts.find((p) => p.slug === "integration-test")).slug,
    "creative-production",
  );
  console.log(
    "Passed Turnstile bot protection, dual-email HTML delivery, failure, validation, throttling and CMS cluster checks.",
  );
}
run().catch((e) => {
  console.error(e.message.slice(0, 350));
  process.exitCode = 1;
});
