const { chromium } = require("playwright"),
  sharp = require("sharp"),
  fs = require("fs"),
  assert = require("node:assert");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" }),
      url = "http://127.0.0.1:3001";
    p.setDefaultTimeout(9000);
    p.on("pageerror", (e) => console.log("error", e.message));
    await p.goto(url);
    await p.evaluate(() => document.fonts.ready);
    await p.addStyleTag({ content: "nextjs-portal{display:none}" });
    for (let width of [1440, 390]) {
      await p.setViewportSize({ width, height: width === 390 ? 940 : 950 });
      await sharp(await p.screenshot())
        .resize(width === 390 ? 320 : 880)
        .toFile("preview" + width + ".jpg");
    }
    await p.click(".mobile");
    await p.click("nav button");
    await p.click(".dropdown a");
    await p.click(".night a.row");
    await p.click(".landing .btn");
    await p.waitForSelector("form");
    assert((await p.locator("details input:checked").count()) === 1);
    await p.click("form .btn");
    await p.fill("[name=goals]", "Internal QA test only");
    await p.fill("[name=audience]", "Lagos");
    await p.click("form .btn");
    for (const [k, v] of Object.entries({
      name: "QA",
      email: "qa@example.test",
      country: "NG",
      company: "Example test",
    }))
      await p.fill("[name=" + k + "]", v);
    await p.click("form .btn");
    await p.check("[name=consent]");
    assert(!fs.existsSync(".env.local"));
    await p.click("form .btn");
    await p.waitForSelector("main [role=status]");
    console.log(await p.innerText("main [role=status]"));
    for (let file of fs
      .readdirSync(".data")
      .filter((f) => f.endsWith(".json"))) {
      let path = ".data/" + file,
        d = JSON.parse(fs.readFileSync(path));
      if (
        d.email === "qa@example.test" &&
        d.goals === "Internal QA test only"
      ) {
        assert(d.services.includes("AI video"));
        fs.unlinkSync(path);
      }
    }
    await p.goto(url);
    await p.click('[aria-label="Search services"]');
    await p.fill("dialog input", "enterprise websites");
    await p.click("dialog a");
    console.log(await p.innerText("h1"));
    let paths = [
      ...(await (await fetch(url + "/sitemap.xml")).text()).matchAll(
        /<loc>(.*?)<\/loc>/g,
      ),
    ].map((m) => new URL(m[1]).pathname);
    console.log(paths.length);
    assert.equal(new Set(paths).size, paths.length);
    assert(paths.length >= 50);
    for (const path of [
      "/work/ist", "/work/ideal", "/work/auxano", "/work/itshop",
      "/blog/enterprise-website-development-cost-nigeria",
      "/blog/whatsapp-ai-agent-nigeria-business-guide",
      "/blog/ai-video-advertising-cost-nigeria",
    ]) assert(paths.includes(path), path);
    const errors = [];
    for (let path of paths) {
      let r = await p.goto(url + path);
      if (r.status() !== 200) errors.push(path);
      for (let width of [360, 768, 1366]) {
        await p.setViewportSize({ width, height: 860 });
        if (
          await p.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          )
        )
          errors.push([path, width]);
      }
      let issues = await p.evaluate(() =>
        [...document.links]
          .filter((a) => a.origin === location.origin)
          .map((a) => a.pathname),
      );
      for (let l of issues) if (!paths.includes(l)) errors.push(l);
    }
    console.log("Issues", errors);
    assert.equal(errors.length, 0);
  } finally {
    await b.close();
  }
})();
