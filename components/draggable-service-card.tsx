"use client"

import type React from "react"

import { useState, useRef } from "react"

interface DraggableServiceCardProps {
  title: string
  description: string
  backgroundColor: string
  textColor?: string
  delay?: number
}

export function DraggableServiceCard({
  title,
  description,
  backgroundColor,
  textColor = "text-gray-900",
  delay = 0,
}: DraggableServiceCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return

    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    // Snap back to original position with animation
    setTimeout(() => {
      setPosition({ x: 0, y: 0 })
    }, 100)
  }

  return (
    <div
      ref={cardRef}
      className={`${backgroundColor} ${textColor} p-6 rounded-lg shadow-lg cursor-grab active:cursor-grabbing transform transition-all duration-300 hover:scale-105 hover:shadow-xl`}
      style={{
        transform: `translate(${position.x}px, ${position.y}px) ${isDragging ? "rotate(5deg) scale(1.05)" : ""}`,
        zIndex: isDragging ? 50 : 1,
        transitionDelay: `${delay}ms`,
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-sm leading-relaxed opacity-90">{description}</p>

      {/* Drag indicator */}
      <div className="absolute top-2 right-2 opacity-30">
        <div className="grid grid-cols-2 gap-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="w-1 h-1 bg-current rounded-full"></div>
          ))}
        </div>
      </div>
    </div>
  )
}
