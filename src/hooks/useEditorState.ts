import { useEffect, useState } from 'react'
import { Editor } from '@tiptap/react'

export function useEditorState(editor: Editor | null) {
  const [state, setState] = useState({
    bold: false,
    italic: false,
    underline: false,
    strike: false,
    code: false,
    codeBlock: false,
    alignLeft: false,
    alignCenter: false,
    alignRight: false,
    bulletList: false,
    orderedList: false,
    link: false,
    heading: 'paragraph' as 'paragraph' | 'heading1' | 'heading2' | 'heading3',
    canUndo: false,
    canRedo: false,
  })

  useEffect(() => {
    if (!editor) return

    const update = () => {
      let heading: 'paragraph' | 'heading1' | 'heading2' | 'heading3' = 'paragraph'
      if (editor.isActive('heading', { level: 1 })) heading = 'heading1'
      else if (editor.isActive('heading', { level: 2 })) heading = 'heading2'
      else if (editor.isActive('heading', { level: 3 })) heading = 'heading3'

      setState({
        bold: editor.isActive('bold'),
        italic: editor.isActive('italic'),
        underline: editor.isActive('underline'),
        strike: editor.isActive('strike'),
        code: editor.isActive('code'),
        codeBlock: editor.isActive('codeBlock'),
        alignLeft: editor.isActive({ textAlign: 'left' }),
        alignCenter: editor.isActive({ textAlign: 'center' }),
        alignRight: editor.isActive({ textAlign: 'right' }),
        bulletList: editor.isActive({ textAlign: 'bulletList' }),
        orderedList: editor.isActive({ textAlign: 'orderedList' }),
        link: editor.isActive('link'),
        heading,
        canUndo: editor.can().undo(),
        canRedo: editor.can().redo(),
      })
    }

    update()
    editor.on('selectionUpdate', update)
    editor.on('transaction', update)

    return () => {
      editor.off('selectionUpdate', update)
      editor.off('transaction', update)
    }
  }, [editor])

  return state
}
