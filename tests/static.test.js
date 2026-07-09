import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { rounds } from "../data.js";

test("round data is complete and internally consistent", () => {
  assert.equal(rounds.length, 4);

  for (const round of rounds) {
    assert.ok(round.claim);
    assert.ok(round.context);
    assert.ok(
      ["supported", "uncertain", "unsupported"].includes(round.correctJudgment),
    );
    assert.equal(round.sources.length, 4);
    assert.ok(
      round.sources.some((source) => source.id === round.strongestSourceId),
    );

    for (const source of round.sources) {
      assert.ok(source.id);
      assert.ok(source.title);
      assert.ok(["high", "medium", "low"].includes(source.reliability));
    }
  }
});

test("html loads the module script and exposes required controls", async () => {
  const html = await readFile(
    new URL("../index.html", import.meta.url),
    "utf8",
  );

  assert.match(html, /<script type="module" src="script\.js"><\/script>/);
  assert.match(html, /id="source-list"/);
  assert.match(html, /id="answer-summary"/);
  assert.match(html, /data-judgment="supported"/);
  assert.match(html, /data-judgment="uncertain"/);
  assert.match(html, /data-judgment="unsupported"/);
});
