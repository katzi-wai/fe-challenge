import React, { ReactNode, useEffect } from 'react'
import './Modal.css'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  showCloseButton?: boolean
  onCancel?: () => void
  cancelText?: string
  size?: 'small' | 'medium' | 'large'
  className?: string
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  showCloseButton = true,
  onCancel,
  cancelText = 'Cancel',
  size = 'medium',
  className = ''
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
      // Prevent background scroll when modal is open
      document.body.style.overflow = 'hidden'
    }

    return (): void => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${size} ${className}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          {showCloseButton && (
            <button className="modal-close-button" onClick={onClose} aria-label="Close modal">
              ✕
            </button>
          )}
        </div>

        <div className="modal-body">{children}</div>

        {onCancel && (
          <div className="modal-footer">
            <button className="modal-cancel-button" onClick={onCancel}>
              {cancelText}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Modal
