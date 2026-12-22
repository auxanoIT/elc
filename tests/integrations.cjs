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
    ENQUIRY_FROM: "agency@example.test",
    ENQUIRY_TO: "inbox@example.test",
    SANITY_PROJECT_ID: "mock",
  });
  let sent,
    fail = false;
  global.fetch = async (u, opts) => {
    if (String(u).startsWith("https://mock.api.sanity.io/"))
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
    assert.equal(String(u), "https://api.resend.com/emails");
    sent = JSON.parse(opts.body);
    return fail
      ? Response.json(
          { message: "rejected", name: "validation_error" },
          { status: 422 },
        )
      : Response.json({ id: "test-id" });
  };
  const { POST } = await import(source("app/api/enquiry/route"));
  const { articles, topic } = await import(source("app/editorial"));
  const { budgets, timing } = await import(source("app/brief"));
  const submit = (email) =>
    POST(
      new Request("http://localhost/api/enquiry", {
        method: "POST",
        body: new URLSearchParams({
          services: '["enterprise-websites"]',
          name: "QA",
          company: "Example",
          email,
          goals: "Test integrations",
          country: "NG",
          audience: "B2B",
          budget: budgets[0],
          timeline: timing[0],
          preference: "Email",
          consent: "on",
        }),
      }),
    );
  assert.equal((await submit("invalid")).status, 400);
  assert.equal((await submit("review@example.test")).status, 200);
  assert.deepEqual([sent.reply_to].flat(), ["review@example.test"]);
  assert(sent.text.includes("Enterprise websites"));
  assert.equal((await submit("review@example.test")).status, 429);
  fail = true;
  assert.equal((await submit("fail@example.test")).status, 502);
  const posts = await articles();
  assert.equal(
    topic(posts.find((p) => p.slug === "integration-test")).slug,
    "creative-production",
  );
  console.log(
    "Passed mocked delivery, failure, validation, throttling and CMS cluster checks.",
  );
}
run().catch((e) => {
  console.error(e.message.slice(0, 350));
  process.exitCode = 1;
});
