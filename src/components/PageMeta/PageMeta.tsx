import { useEffect } from 'react'

interface PageMetaProps {
  /** The browser tab and search result title. */
  title: string
  /** The search result description. */
  description?: string
}

// Sets the page title and search description when a page opens.
function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = title
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
  }, [title, description])

  return null
}

export default PageMeta
