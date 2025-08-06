'use client'

import { useEffect, useRef, useState } from 'react'
import { ToolButton } from './tool-button'
import { RxLink1, RxLinkBreak1 } from 'react-icons/rx'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface Props {
  onSubmit: (url: string) => void
  onRemove: () => void
  isActive: boolean
  getCurrentUrl?: () => string
}

export default function LinkForm({ onSubmit, onRemove, isActive, getCurrentUrl }: Props) {
  const [url, setUrl] = useState('')
  const [showInput, setShowInput] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isActive) {
      const prev = getCurrentUrl?.() || ''
      setUrl(prev)
      setShowInput(true)
    }
  }, [isActive, getCurrentUrl])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(e.target as Node)) {
        setShowInput(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleOk = () => {
    onSubmit(url)
    setUrl('')
    setShowInput(false)
  }

  const handleRemove = () => {
    onRemove()
    setUrl('')
    setShowInput(false)
  }

  const handleClick = () => {
    const prev = getCurrentUrl?.() || ''
    setUrl(prev)
    setShowInput((prev) => !prev)
  }

  return (
    <div className="relative inline-block">
      <ToolButton
        onClick={handleClick}
        active={isActive}
      >
        <RxLink1 />
      </ToolButton>

      {showInput && (
        <div
          ref={formRef}
          className="absolute left-0 top-full z-50 mt-2 bg-white border rounded shadow-md p-2 flex gap-2 items-center"
        >
          <Input
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className='w-48'
          />
          <Button size="sm" onClick={handleOk}>
            Ok
          </Button>
          <Button size="sm" variant="secondary" onClick={handleRemove}>
            <RxLinkBreak1 className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
