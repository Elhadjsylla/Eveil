import { describe, expect, it } from 'vitest'
import { validateCredentials } from './validation'

describe('validateCredentials', () => {
  it('accepte une saisie complète, même avec des espaces autour de l’e-mail', () => {
    expect(validateCredentials('  moi@exemple.sn ', 'secret')).toBeNull()
  })

  it.each(['', 'moi', 'moi@exemple', 'mo i@exemple.sn'])('refuse l’e-mail « %s »', (email) => {
    expect(validateCredentials(email, 'secret')).toMatch(/e-mail/)
  })

  it('refuse un mot de passe vide', () => {
    expect(validateCredentials('moi@exemple.sn', '')).toMatch(/mot de passe/)
  })
})
