'use client'

import { Button } from '@/components/ui/button'

interface ToolButtonProps {
  children: React.ReactNode
  onClick?: () => void
  active?: boolean
  disabled?: boolean
}

export function ToolButton({ children, onClick, active, disabled }: ToolButtonProps) {
  return (
    <Button
      variant={active ? 'default' : 'secondary'}
      size="sm"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </Button>
  )
}
