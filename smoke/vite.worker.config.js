// A Workers bundle: resolves `geo-resolve` with the conditions Cloudflare's bundler uses, then
// workerd.capnp loads it.
import { defaultClientConditions } from "vite";

export default {
  resolve: { conditions: ["workerd", "worker", ...defaultClientConditions] },
  build: {
    outDir: "dist/worker",
    lib: { entry: "worker.js", formats: ["es"], fileName: "worker" },
  },
};
