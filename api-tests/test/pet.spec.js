import { expect } from 'chai'
import { baseUrl } from '../config/config.js'
import petData from '../fixtures/petData.json' assert { type: 'json' }

describe('Petstore API - Pet CRUD using fetch', function () {
  let petId
  const newPet = {
    ...petData.newPetTemplate,
    id: Date.now()
  }

  it('should create a new pet', async () => {
    const res = await fetch(`${baseUrl}/pet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPet),
    })
    const body = await res.json()
    expect(res.status).to.equal(200)
    expect(body.name).to.equal(newPet.name)
    petId = body.id
  })

  it('should get the pet by ID', async () => {
    const res = await fetch(`${baseUrl}/pet/${petId}`)
    const body = await res.json()
    expect(res.status).to.equal(200)
    expect(body.id).to.equal(petId)
  })

  it('should update the pet', async () => {
    const updatedPet = { ...newPet, status: petData.updatedStatus }
    const res = await fetch(`${baseUrl}/pet`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedPet),
    })
    const body = await res.json()
    expect(res.status).to.equal(200)
    expect(body.status).to.equal(petData.updatedStatus)
  })

  it('should delete the pet', async () => {
    const res = await fetch(`${baseUrl}/pet/${petId}`, {
      method: 'DELETE',
    })
    expect(res.status).to.equal(200)
    // Verify the pet is no longer available
    const verifyResponse = await fetch(`${baseUrl}/pet/${petId}`)
    expect(verifyResponse.status).to.equal(404)
  })
})
