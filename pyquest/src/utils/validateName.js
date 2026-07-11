const NAME_PATTERN = /^[A-Za-z0-9 ]{1,20}$/

export function validateName(rawName) {
  const trimmed = rawName.trim()

  if (trimmed.length === 0) {
    return { valid: false, trimmed, error: 'Type a name to start your quest, coder!' }
  }

  if (!NAME_PATTERN.test(trimmed)) {
    return {
      valid: false,
      trimmed,
      error: 'Just letters, numbers, and spaces please (1–20 characters).',
    }
  }

  return { valid: true, trimmed, error: null }
}
