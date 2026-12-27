import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

const GITHUB_USER = "EmanShehta";
const README_LIMIT = 8000;
const CACHE_MS = 10 * 60 * 1000;
const cache = new Map();

// The browser maps these ids to real links (js/assistant.js), so the model
// can never send a visitor to an address it made up.
export const LINK_IDS = [
  "case-study", "experience", "projects", "demos", "education", "skills",
  "awards", "cv", "email", "linkedin", "github",
];

async function github(path, accept) {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.body;

  const headers = { accept, "user-agent": "portfolio-assistant" };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com${path}`, {
    headers,
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 404) throw new Error("Not found, or not public.");
  if (!res.ok) throw new Error("GitHub is unavailable right now.");

  const body = await res.text();
  cache.set(path, { at: Date.now(), body });
  return body;
}

/** Tools for one request. `send` pushes an event to that visitor's browser. */
export function createTools(send) {
  return [
    betaZodTool({
      name: "list_github_repos",
      description:
        "List Eman's own public GitHub repositories, most recently pushed first, with language, description and last push date. Use for questions about code on GitHub or recent activity that the profile does not answer.",
      inputSchema: z.object({}),
      run: async () => {
        send({ type: "status", text: "Checking GitHub…" });
        const repos = JSON.parse(
          await github(`/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`, "application/vnd.github+json"),
        );
        return JSON.stringify(
          repos.filter((r) => !r.fork).map((r) => ({
            name: r.name,
            language: r.language,
            description: r.description,
            last_push: r.pushed_at?.slice(0, 10),
          })),
        );
      },
    }),
    betaZodTool({
      name: "read_repo_readme",
      description:
        "Read the README of one of Eman's public repositories. Use an exact name returned by list_github_repos.",
      inputSchema: z.object({
        repo: z.string().regex(/^[A-Za-z0-9._-]{1,100}$/).refine((name) => !/^\.+$/.test(name)),
      }),
      run: async ({ repo }) => {
        send({ type: "status", text: `Reading ${repo}…` });
        const text = await github(`/repos/${GITHUB_USER}/${repo}/readme`, "application/vnd.github.raw+json");
        return text.length > README_LIMIT ? `${text.slice(0, README_LIMIT)}\n[README cut here]` : text;
      },
    }),
    betaZodTool({
      name: "show_links",
      description:
        "Show buttons under your answer that open a section of this page, the CV, or a contact channel. Use when the visitor would want to go there next, such as cv and email for hiring questions.",
      inputSchema: z.object({ links: z.array(z.enum(LINK_IDS)).min(1).max(3) }),
      run: async ({ links }) => {
        send({ type: "links", links });
        return "Buttons shown.";
      },
    }),
  ];
}
