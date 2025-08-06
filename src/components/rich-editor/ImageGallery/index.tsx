'use client'

import { useEffect, useState } from 'react'
import { IoMdClose } from 'react-icons/io'
import FileUploader from './FileUploader'
import GalleryImage from './GalleryImage'
import ConfirmDeleteDialog from './ConfirmDeleteDialog'

interface ImageGalleryProps {
  visible: boolean
  onClose: () => void
  onSelect: (src: string) => void
}

export default function ImageGallery({ visible, onClose, onSelect }: ImageGalleryProps) {
  const [images, setImages] = useState<string[]>([])
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [imageToDelete, setImageToDelete] = useState<string | null>(null)


  const handleSelect = (src: string) => {
    onSelect(src)
    onClose()
  }

  const requestDelete = (src: string) => {
    setImageToDelete(src)
    setConfirmOpen(true)
  }

  const confirmDelete = () => {
    if (imageToDelete) {
      setImages((prev) => prev.filter((img) => img !== imageToDelete))
      setImageToDelete(null)
      setConfirmOpen(false)
    }
  }


  const handleUpload = (file: File) => {
    const url = URL.createObjectURL(file)
    setImages((prev) => [...prev, url])
  }

  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-md shadow-lg w-[90%] max-w-3xl p-4 relative">
        <button onClick={onClose} className="absolute right-3 top-3">
          <IoMdClose size={24} />
        </button>

        <h2 className="text-lg font-bold mb-4 text-center">Upload and Select Image</h2>

        {/* Upload Block */}
        <div className=" mb-6">
          <FileUploader onFileUpload={handleUpload} />
        </div>

        {/* Gallery Block */}
        {images.length === 0 ? (
          <p className="text-center mt-4 text-muted-foreground">No images to show...</p>
        ) : (
          <div className="mt-4 max-h-[50vh] overflow-y-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {images.map((src, index) => (
                <GalleryImage
                  key={index}
                  src={src}
                  onDeleteClick={() => requestDelete(src)}
                  onSelectClick={() => handleSelect(src)}
                />
              ))}
            </div>
          </div>
        )}

        <ConfirmDeleteDialog
          open={confirmOpen}
          onCancel={() => setConfirmOpen(false)}
          onConfirm={confirmDelete}
        />

      </div>
    </div>
  )
}
