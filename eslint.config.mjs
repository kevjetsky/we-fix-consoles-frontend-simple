import { defineConfig } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([
  {
    extends: [...next],
  },
  {
    // eslint-config-next 16.5 made this React Compiler rule an error. The existing
    // booking components read the URL fragment and storage in effects on purpose
    // (they only exist in the browser), so it warns until those are reworked
    // rather than blocking every publish.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
    },
  },
]);
