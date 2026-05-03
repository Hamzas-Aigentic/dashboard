import { Octokit } from "@octokit/rest"

function getEnv(name: string): string {
  const v = process.env[name]
  if (!v) throw new Error(`Missing env var: ${name}`)
  return v
}

const owner = process.env.GITHUB_OWNER ?? "Hamzas-Aigentic"
const repo = process.env.GITHUB_REPO ?? "Linkedin_generator"
const branch = process.env.GITHUB_BRANCH ?? "main"

let _client: Octokit | null = null
function client(): Octokit {
  if (_client) return _client
  _client = new Octokit({ auth: getEnv("GITHUB_TOKEN") })
  return _client
}

export type FileRead = {
  path: string
  content: string
  sha: string
  htmlUrl: string
}

export async function readFile(path: string): Promise<FileRead> {
  const res = await client().repos.getContent({ owner, repo, path, ref: branch })
  if (Array.isArray(res.data) || res.data.type !== "file") {
    throw new Error(`Path is not a file: ${path}`)
  }
  return {
    path,
    content: Buffer.from(res.data.content, "base64").toString("utf-8"),
    sha: res.data.sha,
    htmlUrl: res.data.html_url ?? "",
  }
}

export type WriteResult = {
  commitSha: string
  commitUrl: string
}

export async function writeFile(args: {
  path: string
  content: string
  message: string
  sha?: string
}): Promise<WriteResult> {
  const sha = args.sha ?? (await readFile(args.path).then((f) => f.sha).catch(() => undefined))

  const author = {
    name: process.env.GIT_AUTHOR_NAME ?? "Dashboard",
    email: process.env.GIT_AUTHOR_EMAIL ?? "dashboard@local",
  }

  const res = await client().repos.createOrUpdateFileContents({
    owner,
    repo,
    path: args.path,
    message: args.message,
    content: Buffer.from(args.content, "utf-8").toString("base64"),
    sha,
    branch,
    committer: author,
    author,
  })

  return {
    commitSha: res.data.commit.sha ?? "",
    commitUrl: res.data.commit.html_url ?? "",
  }
}

export async function listCommitsForFile(path: string, limit = 5) {
  const res = await client().repos.listCommits({ owner, repo, sha: branch, path, per_page: limit })
  return res.data.map((c) => ({
    sha: c.sha,
    shortSha: c.sha.slice(0, 7),
    message: c.commit.message.split("\n")[0],
    date: c.commit.author?.date ?? c.commit.committer?.date ?? "",
    htmlUrl: c.html_url,
  }))
}

export const repoInfo = { owner, repo, branch }
