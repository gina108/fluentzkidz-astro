import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readdir, readFile, writeFile } from "node:fs/promises";

// The K3 homework pages (public/tarea) load their scripts as app.js?v=__V__.
// After each build, stamp a fresh version so phones never run an old cached copy.
const tareaVersion = {
  name: "tarea-version",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const base = new URL("tarea/", dir), v = Date.now().toString(36);
      for (const f of await readdir(base)) {
        if (!f.endsWith(".html")) continue;
        const u = new URL(f, base);
        await writeFile(u, (await readFile(u, "utf8")).replaceAll("__V__", v));
      }
    }
  }
};

export default defineConfig({
  site: "https://fluentzkidz.com",
  integrations: [sitemap(), tareaVersion]
});
