import { useState, useEffect, useCallback } from 'react'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [trailPosition, setTrailPosition] = useState({ x: -100, y: -100 })
  const [isPointer, setIsPointer] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(true)

  // Check for touch device after mount
  useEffect(() => {
    const checkTouch = () => {
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
      const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches
      setIsTouchDevice(hasTouch && hasCoarsePointer)
    }
    checkTouch()
  }, [])

  const updateCursor = useCallback((e) => {
    setPosition({ x: e.clientX, y: e.clientY })
    setIsVisible(true)
  }, [])

  // Smooth trail follow - faster and smoother
  useEffect(() => {
    if (isTouchDevice) return

    let animationId
    const animate = () => {
      setTrailPosition(prev => ({
        x: prev.x + (position.x - prev.x) * 0.35,
        y: prev.y + (position.y - prev.y) * 0.35
      }))
      animationId = requestAnimationFrame(animate)
    }
    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [position, isTouchDevice])

  useEffect(() => {
    if (isTouchDevice) return

    const handleMouseMove = (e) => {
      updateCursor(e)

      // Check if hovering over clickable element
      const target = e.target
      const isClickable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.classList.contains('hover-lift') ||
        target.classList.contains('cursor-pointer')

      setIsPointer(isClickable)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [updateCursor, isTouchDevice])

  // Don't render on touch devices
  if (isTouchDevice) {
    return null
  }

  return (
    <>
      {/* Outer Ring - Follows with slight delay */}
      <div
        className="fixed pointer-events-none rounded-full border-2"
        style={{
          left: trailPosition.x,
          top: trailPosition.y,
          width: isPointer ? '50px' : '40px',
          height: isPointer ? '50px' : '40px',
          transform: 'translate(-50%, -50%)',
          borderColor: '#C5A44E',
          backgroundColor: isPointer ? 'rgba(197, 164, 78, 0.1)' : 'transparent',
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 0.8 : isPointer ? 1.2 : 1,
          zIndex: 99998,
          transition: 'width 0.15s, height 0.15s, scale 0.15s, opacity 0.15s, background-color 0.15s',
        }}
      >
        {/* Rotating decoration */}
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{
            animationDuration: '2s',
            borderTop: '2px solid #BF9B4F',
            borderRight: '2px solid transparent',
            borderBottom: '2px solid transparent',
            borderLeft: '2px solid transparent',
          }}
        />
      </div>

      {/* Inner Dot - Direct follow (no transition for instant response) */}
      <div
        className="fixed pointer-events-none rounded-full"
        style={{
          left: position.x,
          top: position.y,
          width: isPointer ? '8px' : '12px',
          height: isPointer ? '8px' : '12px',
          transform: 'translate(-50%, -50%)',
          backgroundColor: isClicking ? '#E8D9B5' : '#C5A44E',
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 1.5 : 1,
          boxShadow: '0 0 15px rgba(197, 164, 78, 0.6), 0 0 30px rgba(197, 164, 78, 0.3)',
          zIndex: 99999,
          transition: 'width 0.1s, height 0.1s, scale 0.1s, background-color 0.1s',
        }}
      />

      {/* Click ripple effect */}
      {isClicking && (
        <div
          className="fixed pointer-events-none rounded-full animate-ping"
          style={{
            left: position.x,
            top: position.y,
            width: '40px',
            height: '40px',
            transform: 'translate(-50%, -50%)',
            border: '2px solid #C5A44E',
            animationDuration: '0.3s',
            zIndex: 99997,
          }}
        />
      )}

      {/* Pointer indicator - crown */}
      {isPointer && isVisible && (
        <div
          className="fixed pointer-events-none"
          style={{
            left: position.x + 16,
            top: position.y - 16,
            opacity: 0.85,
            zIndex: 99999,
            transition: 'opacity 0.1s',
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="#C5A44E"
          >
            <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5z" />
          </svg>
        </div>
      )}
    </>
  )
}

export default CustomCursor
