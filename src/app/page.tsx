'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [data, setData] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Get backend URL from environment variable
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
    console.log('Backend URL:', backendUrl);
    
    if (!backendUrl) {
      setError('Backend URL not configured')
      return
    }

    fetch(`${backendUrl}/api/hello`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then((data) => {
        setData(data.message)
      })
      .catch((err) => {
        setError(`Failed to fetch: ${err.message}`)
      })
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Frontend-Backend Connection Test</h1>
        {error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <p>{data ? data : 'Loading...'}</p>
        )}
        <p className="mt-4 text-sm text-gray-500">
          Connecting to: {process.env.NEXT_PUBLIC_BACKEND_URL || 'Not configured'}
        </p>
      </div>
    </main>
  )
}
