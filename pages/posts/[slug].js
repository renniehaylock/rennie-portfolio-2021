import Link from 'next/link'
import Head from '../../components/head'
import styles from '../../styles/Home.module.css'
import { TopHeader, Text } from '../../components/typography'
import { getAllPostSlugs, getPost } from '../../lib/posts'

export default function Post({ post }) {
  return (
    <div className={styles.container}>
      <Head title={post.title} />
      <main>
        <div>
          <div className="back-link">
            <Link href="/">← Rennie Haylock</Link>
          </div>
          <TopHeader size={42}>{post.draft ? `[Draft] ${post.title}` : post.title}</TopHeader>
          <Text xsmall color="rgba(255,255,255,0.5)">{post.date}</Text>
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
        </div>
        <style jsx>{`
        .back-link {
          color: rgba(255,255,255,0.5);
          font-size: 14px;
          margin-bottom: 30px;
        }
        .back-link:hover {
          color: rgba(255,255,255,0.9);
        }
        .post-body {
          margin-top: 40px;
          color: rgba(255,255,255,0.8);
          font-size: 16px;
          font-weight: 300;
          line-height: 29px;
          letter-spacing: 0.02em;
        }
        .post-body :global(h1),
        .post-body :global(h2),
        .post-body :global(h3) {
          /* Crimson Pro runs about 1.3x smaller than Inter, so these sizes are scaled up to match. */
          font-family: 'Crimson Pro', serif;
          letter-spacing: normal;
          color: rgba(255,255,255,0.9);
          font-weight: 300;
          line-height: 1.3;
          margin: 56px 0 10px;
        }
        .post-body :global(h1) { font-size: 34px; }
        .post-body :global(h2) { font-size: 28px; }
        .post-body :global(h3) { font-size: 25px; }
        .post-body :global(p),
        .post-body :global(ul),
        .post-body :global(ol) {
          margin: 0 0 28px;
        }
        .post-body :global(li) {
          margin-bottom: 6px;
        }
        .post-body :global(a) {
          color: #F8E71C;
          text-decoration: underline;
        }
        .post-body :global(strong) {
          color: rgba(255,255,255,0.95);
          font-weight: 600;
        }
        .post-body :global(blockquote) {
          margin: 0 0 28px;
          padding-left: 18px;
          border-left: 3px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.6);
        }
        .post-body :global(code) {
          font-family: Menlo, Monaco, 'Courier New', monospace;
          font-size: 0.85em;
          background: rgba(255,255,255,0.08);
          padding: 2px 5px;
          border-radius: 4px;
        }
        .post-body :global(pre) {
          background: rgba(255,255,255,0.05);
          padding: 15px 18px;
          border-radius: 10px;
          overflow-x: auto;
          margin: 0 0 28px;
        }
        .post-body :global(pre code) {
          background: none;
          padding: 0;
          font-size: 14px;
          line-height: 22px;
        }
        .post-body :global(img) {
          max-width: 100%;
          border-radius: 10px;
        }
        .post-body :global(hr) {
          border: none;
          border-top: 2px solid rgba(255,255,255,0.05);
          margin: 40px 0;
        }`}</style>
      </main>
    </div>
  )
}

export async function getStaticPaths() {
  return {
    paths: getAllPostSlugs().map((slug) => ({ params: { slug } })),
    // The dev server caches this list, so a new post would 404 until a restart. In dev,
    // look posts up on request instead (getStaticProps 404s unknown slugs). Production
    // builds generate exactly the posts that exist.
    fallback: process.env.NODE_ENV === 'development' ? 'blocking' : false,
  }
}

export async function getStaticProps({ params }) {
  const post = await getPost(params.slug)
  if (!post) return { notFound: true }
  return { props: { post } }
}
