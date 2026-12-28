
/**
 * Return the base API URI
 */
export function baseApiUri() {
  return '/_api/web'
}

/**
 * Remove unsupported characters from a new file name, never from its folder path.
 */
export function sanitizeUploadFileName(fileName: string) {
  const name = fileName.replace(/[~"#%&*:<>?\\/|{}]/g, '').trim()

  if (!name) {
    throw new TypeError('File name must contain at least one supported character.')
  }

  return name
}
