import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // Using a placeholder image service that creates images based on text
    // In production, you would integrate with DALL-E, Stable Diffusion, or similar
    const apiKey = process.env.OPENAI_API_KEY

    if (apiKey) {
      // OpenAI DALL-E integration
      const response = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'dall-e-3',
          prompt: prompt,
          n: 1,
          size: '1024x1024',
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error?.message || 'Failed to generate image')
      }

      const data = await response.json()
      return NextResponse.json({ imageUrl: data.data[0].url })
    } else {
      // Fallback: Use a placeholder service for demo purposes
      // This generates a unique placeholder image with the prompt text
      const encodedPrompt = encodeURIComponent(prompt.substring(0, 50))
      const imageUrl = `https://via.placeholder.com/1024x1024/667eea/ffffff?text=${encodedPrompt}`

      return NextResponse.json({
        imageUrl,
        note: 'Demo mode - Set OPENAI_API_KEY for real image generation'
      })
    }
  } catch (error: any) {
    console.error('Image generation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    )
  }
}
