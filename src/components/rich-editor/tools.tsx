'use client'

import { ToolButton } from './tool-button'
import { Editor } from '@tiptap/react'
import {
  RxFontBold,
  RxFontItalic,
  RxUnderline,
  RxStrikethrough,
  RxCode,
  RxTextAlignLeft,
  RxTextAlignCenter,
  RxTextAlignRight,
  RxImage,
  RxEyeOpen,
} from 'react-icons/rx'
import { BiCodeBlock, BiListOl, BiListUl, BiUndo, BiRedo, BiSave } from 'react-icons/bi'
import { useEditorState } from '@/hooks/useEditorState'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import LinkForm from './LinkForm'
import { Button } from '../ui/button'

interface ToolsProps {
  editor: Editor | null
  onImageSelect: (url: string) => void | null
  onPreview?: () => void
  onSave?: () => void
}

const headingOptions = [
  { task: 'paragraph', label: 'Paragraph' },
  { task: 'heading1', label: 'Heading 1' },
  { task: 'heading2', label: 'Heading 2' },
  { task: 'heading3', label: 'Heading 3' },
]

export default function Tools({ editor, onImageSelect, onSave, onPreview }: ToolsProps) {
  if (!editor) return null

  const { bold, italic, underline, strike, code, codeBlock,
    alignLeft, alignCenter, alignRight, heading, link, canUndo, canRedo
  } = useEditorState(editor)

  const handleClick = (action: string) => {
    if (!editor) return

    const chain = editor.chain().focus()

    switch (action) {
      case 'bold':
        chain.toggleBold().run()
        break
      case 'italic':
        chain.toggleItalic().run()
        break
      case 'underline':
        chain.toggleUnderline().run()
        break
      case 'strike':
        chain.toggleStrike().run()
        break
      case 'code':
        chain.toggleCode().run()
        break
      case 'codeBlock':
        chain.toggleCodeBlock().run()
        break
      case 'alignLeft':
        chain.setTextAlign('left').run()
        break
      case 'alignCenter':
        chain.setTextAlign('center').run()
        break
      case 'alignRight':
        chain.setTextAlign('right').run()
        break
      case 'bulletList': 
        chain.toggleBulletList().run()
        break
      case 'orderedList': 
        chain.toggleOrderedList().run()
        break
      case 'image':
        onImageSelect?.()
        break
      case 'undo':
        chain.undo().run()
        break
      case 'redo':
        chain.redo().run()
        break
    }
  }

  function handleHeadingChange(task: string) {
    if (!editor) return

    const chain = editor.chain().focus()

    switch (task) {
      case 'paragraph':
        chain.setParagraph().run()
        break
      case 'heading1':
        chain.setHeading({ level: 1 }).run()
        break
      case 'heading2':
        chain.setHeading({ level: 2 }).run()
        break
      case 'heading3':
        chain.setHeading({ level: 3 }).run()
        break
    }
  }

  function handleSubmitLink(url: string) {
    if (!url.trim().length) return;
    editor?.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }

  function handleUnlink() {
    editor?.chain().focus().unsetLink().run()
  }

  function getCurrentUrl() {
    return editor?.getAttributes('link')?.href || ''
  }

  return (
    <div className="flex p-2 border-b bg-white p-2">
      <div className="flex flex-wrap gap-2">
        

        <ToolButton
          onClick={() => handleClick('bold')}
          active={bold}
        >
          <RxFontBold />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('italic')}
          active={italic}
        >
          <RxFontItalic />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('underline')}
          active={underline}
        >
          <RxUnderline />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('strike')}
          active={strike}
        >
          <RxStrikethrough />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('code')}
          active={code}
        >
          <RxCode />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('codeBlock')}
          active={codeBlock}
        >
          <BiCodeBlock />
        </ToolButton>

        <LinkForm
          isActive={link}
          getCurrentUrl={getCurrentUrl}
          onSubmit={handleSubmitLink}
          onRemove={handleUnlink}
        />

        <ToolButton
          onClick={() => handleClick('alignLeft')}
          active={alignLeft}
        >
          <RxTextAlignLeft />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('alignCenter')}
          active={alignCenter}
        >
          <RxTextAlignCenter />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('alignRight')}
          active={alignRight}
        >
          <RxTextAlignRight />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('bulletList')}
          active={editor.isActive('bulletList')}
        >
          <BiListUl />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('orderedList')}
          active={editor.isActive('orderedList')}
        >
          <BiListOl />
        </ToolButton>

        <ToolButton onClick={() => handleClick('image')}>
          <RxImage />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('undo')}
          active={false}
          disabled={!canUndo}
        >
          <BiUndo />
        </ToolButton>

        <ToolButton
          onClick={() => handleClick('redo')}
          active={false}
          disabled={!canRedo}
        >
          <BiRedo />
        </ToolButton>

        <Select
          onValueChange={handleHeadingChange}
          value={heading}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Text type" />
          </SelectTrigger>

          <SelectContent>
            {headingOptions.map(({ task, label }) => (
              <SelectItem key={task} value={task}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
      </div>
      <div className="ml-auto flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={onPreview}
        >
          <RxEyeOpen size={24} />
          Preview
        </Button>

        <Button
          variant="default"
          size="sm"
          onClick={onSave}
        >
          <BiSave size={24} />
          Save
        </Button>
      </div>
    </div>
  )
}
