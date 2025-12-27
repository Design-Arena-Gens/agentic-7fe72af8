'use client'

import { useState } from 'react'

interface PromotionRequest {
  restaurantName: string
  cuisine: string
  promotionType: string
  targetAudience: string
  specialDetails: string
}

export default function Home() {
  const [formData, setFormData] = useState<PromotionRequest>({
    restaurantName: '',
    cuisine: '',
    promotionType: 'discount',
    targetAudience: '',
    specialDetails: ''
  })

  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult('')

    try {
      const response = await fetch('/api/generate-promotion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate promotion')
      }

      const data = await response.json()
      setResult(data.promotion)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const loadExample = (example: Partial<PromotionRequest>) => {
    setFormData(prev => ({ ...prev, ...example }))
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🍽️ Restaurant Promotions Agent</h1>
        <p>AI-powered marketing campaigns for your restaurant</p>
      </div>

      <div className="main-content">
        <form onSubmit={handleSubmit} className="input-section">
          <div className="form-group">
            <label htmlFor="restaurantName">Restaurant Name</label>
            <input
              id="restaurantName"
              type="text"
              value={formData.restaurantName}
              onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
              placeholder="e.g., The Golden Fork"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cuisine">Cuisine Type</label>
            <input
              id="cuisine"
              type="text"
              value={formData.cuisine}
              onChange={(e) => setFormData({ ...formData, cuisine: e.target.value })}
              placeholder="e.g., Italian, Mexican, Asian Fusion"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="promotionType">Promotion Type</label>
            <select
              id="promotionType"
              value={formData.promotionType}
              onChange={(e) => setFormData({ ...formData, promotionType: e.target.value })}
              required
            >
              <option value="discount">Discount/Special Offer</option>
              <option value="event">Special Event</option>
              <option value="menu">New Menu Item</option>
              <option value="seasonal">Seasonal Campaign</option>
              <option value="loyalty">Loyalty Program</option>
              <option value="social">Social Media Campaign</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="targetAudience">Target Audience</label>
            <input
              id="targetAudience"
              type="text"
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              placeholder="e.g., Families, Young professionals, Date nights"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="specialDetails">Special Details/Requirements</label>
            <textarea
              id="specialDetails"
              value={formData.specialDetails}
              onChange={(e) => setFormData({ ...formData, specialDetails: e.target.value })}
              placeholder="Any specific requirements, themes, or details..."
            />
          </div>

          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Generating...' : 'Generate Promotion'}
          </button>
        </form>

        {loading && (
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Creating your promotion campaign...</p>
          </div>
        )}

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="result-section">
            <h2>📢 Your Promotion Campaign</h2>
            <div className="result-content">{result}</div>
          </div>
        )}

        <div className="examples">
          <div
            className="example-card"
            onClick={() => loadExample({
              restaurantName: 'Bella Vista',
              cuisine: 'Italian',
              promotionType: 'discount',
              targetAudience: 'Date night couples',
              specialDetails: 'Valentine\'s Day special'
            })}
          >
            <h3>💑 Date Night</h3>
            <p>Romantic Italian dinner special</p>
          </div>

          <div
            className="example-card"
            onClick={() => loadExample({
              restaurantName: 'Taco Fiesta',
              cuisine: 'Mexican',
              promotionType: 'event',
              targetAudience: 'Young adults',
              specialDetails: 'Live music and margarita specials'
            })}
          >
            <h3>🎉 Happy Hour</h3>
            <p>Mexican restaurant event</p>
          </div>

          <div
            className="example-card"
            onClick={() => loadExample({
              restaurantName: 'Sushi Palace',
              cuisine: 'Japanese',
              promotionType: 'menu',
              targetAudience: 'Food enthusiasts',
              specialDetails: 'New omakase tasting menu'
            })}
          >
            <h3>🍱 New Menu</h3>
            <p>Launch premium sushi experience</p>
          </div>
        </div>
      </div>
    </div>
  )
}
