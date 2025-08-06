'use client'

import { Button } from '@/components/ui/button'
import { Trash2, Check } from 'lucide-react'

interface Props {
  src: string
  onDeleteClick: () => void
  onSelectClick: () => void
}

export default function GalleryImage({ src, onDeleteClick, onSelectClick }: Props) {
  return (
    <div className="border rounded-md overflow-hidden shadow-sm relative group transition-all duration-150">
      {/* Image */}
      <img
        src={src}
        alt="Uploaded"
        className="w-full h-32 object-cover cursor-pointer"
        onClick={onSelectClick}
      />

      {/* Buttons on hover */}
      <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <Button
          size="icon"
          variant="destructive"
          onClick={onDeleteClick}
          className="w-7 h-7"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
        <Button
          size="icon"
          variant="default"
          onClick={onSelectClick}
          className="w-7 h-7"
        >
          <Check className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
