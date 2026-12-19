import Head from 'next/head'

export default function PresentationPage() {
  return (
    <>
      <Head>
        <title>LinguaLife — 3-Month Intensive Acceleration Presentation</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <iframe
        src="/presentation.html"
        title="Presentación LinguaLife"
        style={{
          width: '100vw',
          height: '100dvh',
          border: 'none',
          display: 'block',
          position: 'fixed',
          inset: 0,
          background: 'var(--canvas)',
        }}
      />
    </>
  )
}
