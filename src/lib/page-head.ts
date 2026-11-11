export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} | FlowHub` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | FlowHub` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}