import Link from 'next/link'
import Head from '../components/head'
import styles from '../styles/Home.module.css'
import { Heading, Text, TopHeader } from '../components/typography'
import ContentBox from '../components/contentBox'
import BlogPostRow from '../components/blogPostRow'

import projects from '../data/projects'
import links from '../data/links'
import { getAllPosts } from '../lib/posts'

export default function Home({ posts }) {
  return (
    <div className={styles.container}>
      <Head />
      <main className={styles.main}>
        <div className="header-section">
          <TopHeader>Rennie Haylock</TopHeader>
          <Text large serif>
            Hi! I’m Rennie, a software developer, designer and founder living in Seattle.
            I spend most of my time building <a href="https://huntr.co">Huntr</a>.
            You can see some of my projects below.
            Follow me on <a href="https://twitter.com/RennieHaylock">Twitter</a> or <a href="mailto:renniehaylock@gmail.com">contact me</a>.
          </Text>
        </div>
        <div>
          <Heading large>My Projects</Heading>
          <div className="grid">
            {projects.map(({title, link, color, lightColor, description, bgOpacity}) => {
              return <ContentBox
                key={title}
                title={title}
                link={link}
                color={color}
                textColor={lightColor}
                description={description}
                bgOpacity={bgOpacity} />
            })}
          </div>
        </div>
        {posts.length > 0 && (
          <div>
            <Heading large>Writing</Heading>
            <div className="grid">
              {posts.map(({slug, title, date, color, description, draft}) => {
                return <BlogPostRow
                  key={slug}
                  title={draft ? `[Draft] ${title}` : title}
                  description={description}
                  link={`/posts/${slug}`}
                  date={date}
                  color={color || undefined} />
              })}
            </div>
          </div>
        )}
        <div>
          <Heading large>Inspiration from around the web</Heading>
          <div className="grid">
            {links.map(({title, link, date, color, lightColor, description}) => {
              return <BlogPostRow
                key={title}
                title={title}
                description={description}
                link={link}
                date={date}
                descriptionColor={lightColor}
                color={color} />
            })}
          </div>
        </div>
      </main>
    </div>
  )
}

export async function getStaticProps() {
  return { props: { posts: getAllPosts() } }
}
