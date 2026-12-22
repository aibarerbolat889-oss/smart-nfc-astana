// Run with Node 22.7+ from the repository root using node tests/wifi-qr.mjs
import assert from "node:assert/strict";
import { wifiPayload, wifiMatrix, renderWifi } from "../wifi-qr.js";

assert.equal(wifiPayload("Guest", "test1234"), "WIFI:T:WPA;S:Guest;P:test1234;;");
assert.equal(wifiPayload("Қонақ"), "WIFI:T:nopass;S:Қонақ;;");
assert.equal(wifiPayload(" Test  ", " 123456 "), "WIFI:T:WPA;S: Test  ;P: 123456 ;;");
assert.equal(wifiPayload('a:b;,c"\\','a\\b;c:,1"'), String.raw`WIFI:T:WPA;S:a\:b\;\,c\"\\;P:a\\b\;c\:\,1\";;`);
assert.throws(() => wifiPayload("  ", "test1234"));
const matrix = (name, password) => wifiMatrix(name, password).modules;
assert.notDeepEqual(matrix("Guest", "test1234"), matrix("Guest", "test1235"));
assert.notDeepEqual(matrix("Guest", "test1234"), matrix("Guest 2", "test1234"));

for (const pair of [["Guest", ""], ["Қонақ", "тест12345"], ["a".repeat(32), "x".repeat(63)]]) {
  const qr = wifiMatrix(...pair);
  const canvas = {
    getContext() {
      return { fillRect(x, y, width, height) {
        if (this.fillStyle === "white") return;
        assert.equal(width, height);
        assert.ok(width >= 4);
        assert.ok(x >= 4*width && y >= 4*height);
        assert.ok(x + 5*width <= canvas.width && y + 5*height <= canvas.height);
        assert.ok(qr.getModule(x/width - 4, y/height - 4));
      }};
    },
    toDataURL(type) {
      assert.equal(type, "image/png");
      assert.equal(this.width, this.height);
      assert.ok(this.width >= 640);
      return "png";
    }
  };
  globalThis.document = { createElement: () => canvas };
  assert.equal(renderWifi(...pair), "png");
}
delete globalThis.document;
console.log("Wi-Fi QR tests passed");
