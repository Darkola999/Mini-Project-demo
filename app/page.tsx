"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [topText, setTopText] = useState("TOP TEXT")
  const [bottomText, setBottomText] = useState("BOTTOM TEXT")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#f0f0f0"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    if (image) {
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    }

    ctx.font = "bold 48px Arial"
    ctx.fillStyle = "#FFFFFF"
    ctx.strokeStyle = "#000000"
    ctx.lineWidth = 3
    ctx.textAlign = "center"

    ctx.strokeText(topText, canvas.width / 2, 60)
    ctx.fillText(topText, canvas.width / 2, 60)

    ctx.strokeText(bottomText, canvas.width / 2, canvas.height - 20)
    ctx.fillText(bottomText, canvas.width / 2, canvas.height - 20)
  }, [image, topText, bottomText])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => setImage(img)
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const downloadMeme = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement("a")
    link.href = canvas.toDataURL("image/png")
    link.download = `meme-${Date.now()}.png`
    link.click()
  }

  return (
    <main className="min-h-screen bg-white p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Meme Generator</h1>

        <canvas ref={canvasRef} width={500} height={500} className="w-full border-2 border-gray-300 rounded mb-6" />

        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full bg-blue-600 text-white py-2 rounded mb-6 hover:bg-blue-700"
        >
          Upload Image
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Top Text</label>
          <input
            type="text"
            value={topText}
            onChange={(e) => setTopText(e.target.value.toUpperCase())}
            className="w-full border border-gray-300 p-2 rounded"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Bottom Text</label>
          <input
            type="text"
            value={bottomText}
            onChange={(e) => setBottomText(e.target.value.toUpperCase())}
            className="w-full border border-gray-300 p-2 rounded"
          />
        </div>

        <button onClick={downloadMeme} className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Download Meme
        </button>
      </div>
    </main>
  )
}
