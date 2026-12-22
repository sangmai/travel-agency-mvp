import { test } from "node:test";
import assert from "node:assert/strict";
import { estRobot, pageOrigine } from "./devis.ts";

const HOME = "https://voyagevietnam-surmesure.com/";

test("a count a browser can send passes, a name does not", () => {
  for (const v of ["", "2", "30"]) assert.equal(estRobot(v), false);
  for (const v of ["Jean", "2 Mi", "-1", "1e3"]) assert.equal(estRobot(v), true);
});

test("the previous page is used only when the form was sent from home", () => {
  assert.equal(pageOrigine(HOME, "/visa-vietnam/"), "/visa-vietnam/");
  assert.equal(pageOrigine(`${HOME}blog/x/`, "/visa-vietnam/"), "/blog/x/");
  assert.equal(pageOrigine(HOME, ""), "/");
  assert.equal(pageOrigine(null, ""), "/");
});

test("a forged or useless previous page is ignored", () => {
  for (const p of ["/a?mail=x", "https://x.fr/", "/merci/"])
    assert.equal(pageOrigine(HOME, p), "/");
});
