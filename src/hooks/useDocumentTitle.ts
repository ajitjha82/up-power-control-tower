import { useEffect } from 'react'

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · PRAMAN · UP Power`
  }, [title])
}
