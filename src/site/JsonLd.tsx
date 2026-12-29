/** Labels that tell search engines what a page is. Visitors never see them. */
export function JsonLd({ data }: { data: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(
          /</g,
          '\\u003c',
        ),
      }}
    />
  )
}
