import { DurableObject } from "cloudflare:workers";
import { type BinState, pickJunk, renderBin } from "./bin";

interface Env {
  ASSETS: Fetcher;
  BIN: DurableObjectNamespace<Bin>;
}

const PROFILE = "https://github.com/scwlkr";

// One shared trash can: how many things have been dug out, and the latest one.
export class Bin extends DurableObject<Env> {
  async peek(): Promise<BinState> {
    return (await this.ctx.storage.get<BinState>("state")) ?? { count: 0, item: -1 };
  }

  async dig(): Promise<BinState> {
    const before = await this.peek();
    const after = { count: before.count + 1, item: pickJunk(before.item) };
    await this.ctx.storage.put("state", after);
    return after;
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/bin.svg" || url.pathname === "/dig") {
      const bin = env.BIN.get(env.BIN.idFromName("profile"));

      if (url.pathname === "/dig") {
        if (request.method === "GET") await bin.dig();
        return new Response(null, {
          status: 302,
          headers: { Location: PROFILE, "Cache-Control": "no-store" },
        });
      }

      const state = await bin.peek();
      return new Response(renderBin(state), {
        headers: {
          "Content-Type": "image/svg+xml; charset=utf-8",
          // GitHub's image proxy refetches on every view when told not to cache.
          "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0",
          ETag: '"' + state.count + '"',
          "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
