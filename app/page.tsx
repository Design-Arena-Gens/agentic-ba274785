'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generateImage = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description')
      return
    }

    setLoading(true)
    setError('')
    setImageUrl('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setImageUrl(data.imageUrl)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>WALF Image Generator</h1>
        <p className={styles.subtitle}>Create amazing images from text descriptions</p>

        <div className={styles.inputContainer}>
          <textarea
            className={styles.input}
            placeholder="Describe the image you want to create... (e.g., 'a majestic wolf in a forest under moonlight')"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            disabled={loading}
          />
          <button
            className={styles.button}
            onClick={generateImage}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Image'}
          </button>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        {imageUrl && (
          <div className={styles.imageContainer}>
            <img src={imageUrl} alt={prompt} className={styles.image} />
            <a href={imageUrl} download className={styles.downloadButton}>
              Download Image
            </a>
          </div>
        )}

        {loading && (
          <div className={styles.loader}>
            <div className={styles.spinner}></div>
            <p>Creating your image...</p>
          </div>
        )}
      </div>
    </main>
  )
}
