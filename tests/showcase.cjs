const { chromium } = require("playwright"),
  sharp = require("sharp"),
  assert = require("assert");
(async () => {
  let b = await chromium.launch({ channel: "chrome" });
  try {
    for (let w of [1440, 390]) {
      let p = await b.newPage({
        viewport: { width: w, height: 940 },
        hasTouch: w === 390,
      });
      p.setDefaultTimeout(8000);
      await p.goto("http://127.0.0.1:" + (process.argv[2] || 3001) + "/");
      let s = p.locator("#work");
      await s.scrollIntoViewIfNeeded();
      await p.waitForTimeout(1300);
      await sharp(await s.screenshot())
        .resize(w === 390 ? 300 : 840)
        .jpeg()
        .toFile("work" + w + ".jpg");
      if (w === 1440) {
        for (let i of [1, 2, 3, 0]) {
          await p.locator(".folioList a").nth(i).hover();
          await p.waitForTimeout(180);
          assert.equal(
            await p.locator(".folioList a").nth(i).getAttribute("data-active"),
            "true",
          );
        }
        await p.locator(".computer").hover({ force: true });
        await p.waitForTimeout(900);
        console.log(
          await p
            .locator(".computer img")
            .first()
            .evaluate((x) => getComputedStyle(x).transform),
        );
      } else {
        let c = await p.context().newCDPSession(p);
        let y = (await p.locator(".devices").boundingBox()).y + 100;
        for (let [type, x] of [
          ["touchStart", 290],
          ["touchMove", 85],
          ["touchEnd", 0],
        ])
          await c.send("Input.dispatchTouchEvent", {
            type,
            touchPoints: x ? [{ x, y }] : [],
          });
        await p.waitForTimeout(300);
        assert.equal(
          await p.locator(".devices").getAttribute("href"),
          "/work/itshop",
        );
      }
      await p.click('[aria-label="Next project"]');
      await p.emulateMedia({ reducedMotion: "reduce" });
      console.log(
        await p
          .locator(".computer")
          .evaluate((e) => getComputedStyle(e).animationName),
      );
      await p.locator(".devices").click();
      await p.waitForURL("**/work/*");
      console.log(p.url(), await p.locator("h1").innerText());
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
