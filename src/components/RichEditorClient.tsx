'use client'

import dynamic from 'next/dynamic'

const RichEditor = dynamic(() => import('./rich-editor'), {
  ssr: false,
})

export default function RichEditorClient() {
  return <RichEditor />
}
