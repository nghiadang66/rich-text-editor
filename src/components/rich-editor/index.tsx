'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Tools from './tools'
import Placeholder from '@tiptap/extension-placeholder'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import BulletList from '@tiptap/extension-bullet-list'
import OrderedList from '@tiptap/extension-ordered-list'
import { useState } from 'react'
import ImageGallery from './ImageGallery'

export default function RichEditor() {
    const [showImageGallery, setShowImageGallery] = useState(false)

    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                codeBlock: {
                    HTMLAttributes: {
                        class: 'bg-muted px-2 py-1 rounded',
                    },
                },
            }),
            BulletList,
            OrderedList,
            Underline,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Placeholder.configure({
                placeholder: 'Write something awesome...',
                emptyEditorClass: 'before:content-[attr(data-placeholder)] before:opacity-50 before:pointer-events-none before:absolute before:text-gray-400',
            }),
            Image.configure({
                HTMLAttributes: {
                    class: 'w-[80%] mx-auto',
                },
            }),
            Link.configure({
                openOnClick: false,
            }),
        ],
        content: '',
        editorProps: {
        attributes: {
            class:
                'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none',
            },
        },
        // Prevent hydration mismatch with App Router
        immediatelyRender: false,
    })

    if (!editor) return null

    const handleImageSelect = (src: string) => {
        editor?.chain().focus().setImage({ src }).run()
        setShowImageGallery(false)
    }

    return (
        <div className="w-full h-full flex flex-col space-y-6">
            <div className="sticky top-0 z-10 bg-white z-50">
                <Tools 
                    editor={editor} 
                    onImageSelect={() => setShowImageGallery(true)} 
                    onSave={() => console.log('Save clicked')}
                    onPreview={() => console.log('Preview clicked')}
                />
            </div>

            <div className="flex-1">
                <EditorContent className='h-full' editor={editor} />
            </div>

            <ImageGallery
                visible={showImageGallery}
                onClose={() => setShowImageGallery(false)}
                onSelect={handleImageSelect}
            />
        </div>
    )
}
