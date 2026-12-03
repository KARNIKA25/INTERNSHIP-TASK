import assert from 'node:assert/strict'
import { once } from 'node:events'
import { after, before, describe, it } from 'node:test'
import { createApp } from '../src/app.js'

describe('Student Management API', () => {
  let server
  let baseUrl

  before(async () => {
    server = createApp().listen(0, '127.0.0.1')
    await once(server, 'listening')
    baseUrl = `http://127.0.0.1:${server.address().port}/api/students`
  })

  after(async () => {
    server.close()
    await once(server, 'close')
  })

  it('creates, lists, reads, updates, and deletes a student', async () => {
    const createdResponse = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Ada Lovelace', email: 'ada@example.com', course: 'Mathematics' }),
    })
    assert.equal(createdResponse.status, 201)
    const created = await createdResponse.json()
    assert.equal(created.id, 1)
    assert.equal(createdResponse.headers.get('location'), '/api/students/1')

    const listResponse = await fetch(baseUrl)
    assert.equal(listResponse.status, 200)
    assert.deepEqual(await listResponse.json(), [created])

    const readResponse = await fetch(`${baseUrl}/${created.id}`)
    assert.equal(readResponse.status, 200)
    assert.deepEqual(await readResponse.json(), created)

    const updateResponse = await fetch(`${baseUrl}/${created.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Ada Byron', email: 'ada@example.com', course: 'Computer Science' }),
    })
    assert.equal(updateResponse.status, 200)
    assert.deepEqual(await updateResponse.json(), {
      id: created.id,
      name: 'Ada Byron',
      email: 'ada@example.com',
      course: 'Computer Science',
    })

    const deleteResponse = await fetch(`${baseUrl}/${created.id}`, { method: 'DELETE' })
    assert.equal(deleteResponse.status, 204)
    assert.equal(await deleteResponse.text(), '')

    const missingResponse = await fetch(`${baseUrl}/${created.id}`)
    assert.equal(missingResponse.status, 404)
    assert.deepEqual(await missingResponse.json(), { error: 'Student not found.' })
  })

  it('rejects invalid student data and malformed IDs', async () => {
    const invalidResponse = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', email: 'not-an-email', course: '' }),
    })
    assert.equal(invalidResponse.status, 400)
    assert.equal((await invalidResponse.json()).error, 'Invalid student data.')

    const invalidIdResponse = await fetch(`${baseUrl}/abc`)
    assert.equal(invalidIdResponse.status, 400)
  })

  it('rejects malformed JSON with a clear 400 response', async () => {
    const response = await fetch(baseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"name":',
    })
    assert.equal(response.status, 400)
    assert.deepEqual(await response.json(), { error: 'Request body must contain valid JSON.' })
  })

  it('sets Helmet headers and permits the configured Vite frontend origin', async () => {
    const response = await fetch(baseUrl, { headers: { Origin: 'http://localhost:5173' } })
    assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:5173')
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff')
  })
})
