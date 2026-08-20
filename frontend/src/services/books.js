const ENDPOINT = '/api/books'
const LIMIT = 20

export async function surveyBooks(query, page, signal) {
  const params = new URLSearchParams({
    query,
    page: String(page),
    limit: String(LIMIT),
  })

  let res
  try {
    res = await fetch(`${ENDPOINT}?${params}`, { signal })
  } catch (cause) {
    if (cause.name === 'AbortError') throw cause
    throw new Error('network')
  }

  if (!res.ok) {
    if (res.status === 400) throw new Error('bad-query')
    if (res.status === 502) throw new Error('external')
    throw new Error('server')
  }

  return res.json()
}