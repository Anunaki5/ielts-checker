import type { Handler } from '@netlify/functions'

const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  try {
    const { text, language = 'en-GB' } = JSON.parse(event.body || '{}')
    if (!text) return { statusCode: 400, body: JSON.stringify({ error: 'Text is required' }) }

    const params = new URLSearchParams({ text, language, enabledOnly: 'false' })
    const response = await fetch(`https://api.languagetool.org/v2/check?${params}`)

    if (!response.ok) {
      return { statusCode: response.status, body: JSON.stringify({ error: 'LanguageTool API error' }) }
    }

    const data = await response.json()
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(data),
    }
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal server error' }) }
  }
}

export { handler }
