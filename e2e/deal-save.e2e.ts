/* Save to deal: the estimator opened by HubSpot's Website estimate card, at 1440 and 1280. The
   HubSpot form it saves through is faked, so nothing leaves the machine. */
import { expect, test } from "@playwright/test";

const card = "/?deal-save=s-card-session-1&deal=42&portal=1234567&form=form-guid-123";

for (const width of [1440, 1280]) {
  test(`at ${width}: opened from a deal, Save to deal sends the estimate to the form and closes the window`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const sent: string[] = [];
    await page.route("https://api.hsforms.com/**", async (route) => {
      sent.push(route.request().postData() ?? "");
      await route.fulfill({ status: 200, contentType: "application/json", body: "{}" });
    });
    await page.goto(`${card}#GDKQVofXw`);
    await page.evaluate(() => {
      (window as unknown as { said: unknown[] }).said = [];
      window.addEventListener("message", (event) =>
        (window as unknown as { said: unknown[] }).said.push(event.data),
      );
    });
    const save = page.getByRole("button", { name: "Save to deal" });
    await expect(save).toHaveClass(/primary/);
    await expect(page.locator('[data-focus="act-copy"]')).not.toHaveClass(/primary/);
    await save.click();
    await expect(page.locator('[data-focus="act-deal"]')).toContainText("Saved");
    expect(sent).toHaveLength(1);
    const body = JSON.parse(sent[0] ?? "{}") as { fields: { name: string; value: string }[] };
    expect(body.fields[0]?.name).toBe("message");
    expect(JSON.parse(body.fields[0]?.value ?? "{}")).toEqual({
      session: "s-card-session-1",
      deal: "42",
      link: `${new URL(page.url()).origin}/#GDKQVofXw`,
    });
    await expect
      .poll(() => page.evaluate(() => (window as unknown as { said: unknown[] }).said))
      .toEqual([JSON.stringify({ action: "DONE" })]);
  });
}

test("HubSpot refuses the save: the button says so, and the window stays open", async ({
  page,
}) => {
  await page.route("https://api.hsforms.com/**", (route) => route.fulfill({ status: 400 }));
  await page.goto(`${card}#GDKQVofXw`);
  await page.getByRole("button", { name: "Save to deal" }).click();
  await expect(page.locator('[data-focus="act-deal"]')).toContainText("Save failed");
});

test("opened any other way, the page has no Save to deal, and Copy hours leads", async ({
  page,
}) => {
  await page.goto("/#GDKQVofXw");
  await expect(page.locator('[data-focus="act-copy"]')).toHaveClass(/primary/);
  await expect(page.getByRole("button", { name: "Save to deal" })).toHaveCount(0);
});
