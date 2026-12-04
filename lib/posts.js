import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'posts')

// Drafts (`draft: true` in front matter) show up in `next dev` only.
const showDrafts = process.env.NODE_ENV !== 'production'

function formatDate(date) {
  // YAML parses `2026-12-04` as midnight UTC; format in UTC so it never shifts a day.
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function readPost(fileName) {
  const slug = fileName.replace(/\.md$/, '')
  const file = fs.readFileSync(path.join(postsDirectory, fileName), 'utf8')
  const { data, content } = matter(file)

  if (!data.title || !data.date) {
    throw new Error(`posts/${fileName} needs a "title" and a "date" in its front matter`)
  }

  return {
    slug,
    content,
    meta: {
      slug,
      title: data.title,
      description: data.description || null,
      color: data.color || null,
      draft: !!data.draft,
      timestamp: new Date(data.date).getTime(),
      date: formatDate(data.date),
    },
  }
}

function readAllPosts() {
  if (!fs.existsSync(postsDirectory)) return []
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith('.md'))
    .map(readPost)
    .filter((post) => showDrafts || !post.meta.draft)
}

// Metadata for every published post, newest first.
export function getAllPosts() {
  return readAllPosts()
    .map((post) => post.meta)
    .sort((a, b) => b.timestamp - a.timestamp)
}

export function getAllPostSlugs() {
  return readAllPosts().map((post) => post.slug)
}

export async function getPost(slug) {
  const post = readAllPosts().find((p) => p.slug === slug)
  if (!post) return null
  const processed = await remark().use(html).process(post.content)
  return { ...post.meta, contentHtml: processed.toString() }
}
