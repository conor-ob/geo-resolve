// A Workers module. The smoke test runs when workerd loads it, so a failing check fails startup and
// `workerd test` exits non-zero. The test handler is what `workerd test` calls once it has loaded.
import "./smoke.js";

export default {
  test() {},
};
