import type { XomApiQueryString } from '../types'
import stringifyQuery from '../utils/stringifyQuery'
import { baseApiUri, sanitizeUploadFileName } from './common'

/**
 * Return URI for all the libraries
 */
export function index(query?: XomApiQueryString) {
  return `${baseApiUri()}/Folders${stringifyQuery(query)}`
}

/**
 * Return URI to access folder by relative URL
 */
export function folderByUrl(relativeUrl: string) {
  return `${baseApiUri()}/GetFolderByServerRelativeUrl('${relativeUrl}')`
}

/**
 * Return URL to list of folders within a given folder
 */
export function foldersInFolder(relativeUrl: string, query?: XomApiQueryString) {
  return `${folderByUrl(relativeUrl)}/Folders${stringifyQuery(query)}`
}

/**
 * Return URL to list of files within a given folder
 */
export function filesInFolder(relativeUrl: string, query?: XomApiQueryString) {
  return `${folderByUrl(relativeUrl)}/Files${stringifyQuery(query)}`
}

/**
 * Return URL to upload a file to a folder
 */
export function newFileToFolder(relativeUrl: string, fileName: string, overwrite = true) {
  const name = sanitizeUploadFileName(fileName)
  // A sanitized name may belong to a different file already in the folder.
  const canOverwrite = overwrite && name === fileName

  return `${filesInFolder(relativeUrl)}/Add(overwrite=${canOverwrite},url='${name}')`
}

/**
 * Return URI to access files by relative URL
 */
export function fileByUrl(relativeUrl: string) {
  return `${baseApiUri()}/GetFileByServerRelativeUrl('${relativeUrl}')`
}
