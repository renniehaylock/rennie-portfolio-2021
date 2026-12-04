import Head from 'next/head'

export default function GlobalHead({ title }) {
  return (
    <Head>
      <title>{title ? `${title} · Rennie Haylock` : 'Rennie Haylock'}</title>
      <link rel="icon" href="/favicon.ico" />
      <link rel="preconnect" href="https://fonts.gstatic.com" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300..600&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300&display=swap" rel="stylesheet" />
    </Head>
  )
}
