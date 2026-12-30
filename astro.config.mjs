import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  output: "server",
  adapter: cloudflare(),
  site: "https://rem-ram.me",
  trailingSlash: "never",
  // The project does not use Astro sessions; avoid provisioning a KV binding.
  session: false,
});
