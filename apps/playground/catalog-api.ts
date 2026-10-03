import fs from "node:fs/promises";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import type { Plugin } from "vite";

import { checkCatalog } from "../../scripts/lib/catalog.mjs";

export interface CategoryRecord {
  label: string;
  description?: string;
  parent?: string;
  members?: string[];
}

/** Full replacement of the registry plus each icon's category list. */
export interface CategoryUpdate {
  categories: Record<string, CategoryRecord>;
  iconCategories: Record<string, string[]>;
}

const MAX_BODY_BYTES = 2 * 1024 * 1024;

function readBody(req: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) reject(new Error("Request body too large"));
      else chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

/**
 * Dev-only endpoint that lets the playground edit categories in catalog/icons.json.
 * The file stays the source of truth: edits are validated with the same checks as
 * `npm run validate`, then written to disk, and Vite HMR reloads the page data.
 */
export function catalogApi(rootDir: string): Plugin {
  const catalogPath = path.join(rootDir, "catalog", "icons.json");
  const schemaPath = path.join(rootDir, "schemas", "catalog.schema.json");

  return {
    name: "hertls-catalog-api",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/api/catalog/categories", async (req, res) => {
        if (req.method !== "PUT") return send(res, 405, { errors: ["Use PUT"] });

        // Vite allows any origin by default; only accept writes from the playground itself.
        const origin = req.headers.origin;
        if (origin && new URL(origin).host !== req.headers.host) {
          return send(res, 403, { errors: ["Cross-origin writes are not allowed"] });
        }

        try {
          const update = JSON.parse(await readBody(req)) as CategoryUpdate;
          const [catalog, schema] = await Promise.all([
            fs.readFile(catalogPath, "utf8").then(JSON.parse),
            fs.readFile(schemaPath, "utf8").then(JSON.parse),
          ]);

          const icons = Object.fromEntries(
            Object.entries(catalog.icons as Record<string, { categories: string[] }>).map(
              ([name, meta]) => [
                name,
                name in update.iconCategories
                  ? { ...meta, categories: update.iconCategories[name] }
                  : meta,
              ],
            ),
          );
          const { $schema, version, categories: _previous, icons: _icons, ...rest } = catalog;
          const next = { $schema, version, categories: update.categories, ...rest, icons };

          const errors = checkCatalog(next, schema);
          if (errors.length) return send(res, 422, { errors });

          await fs.writeFile(catalogPath, `${JSON.stringify(next, null, 2)}\n`);
          send(res, 200, { ok: true });
        } catch (err) {
          send(res, 400, { errors: [err instanceof Error ? err.message : String(err)] });
        }
      });
    },
  };
}
