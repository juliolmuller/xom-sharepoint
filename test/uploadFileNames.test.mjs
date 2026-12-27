/* eslint-env node */
import axios from 'axios'
import assert from 'node:assert/strict'
import { test } from 'node:test'

import xomSharePoint from '../build/index.cjs.js'

function setup(t) {
  const uploads = []
  t.mock.method(axios.defaults, 'adapter', (config) => {
    if (config.url === '/_api/ContextInfo') {
      return Promise.resolve({ data: { FormDigestValue: 'digest' } })
    }
    if (config.method === 'get') {
      return Promise.resolve({ data: { Id: 1, ListItemEntityTypeFullName: 'SP.Data.TasksListItem' } })
    }

    uploads.push(config)

    return Promise.resolve({ data: { __metadata: { type: 'SP.File' } } })
  })

  const site = xomSharePoint('https://example.invalid/sites/demo')

  return { uploads, folder: site.getFolder('Docs/Reports'), list: site.getList('Tasks') }
}

test('folder uploads sanitize only the name and avoid overwriting a different file', async (t) => {
  const { uploads, folder } = setup(t)
  const bytes = new Uint8Array([1, 2]).buffer
  await folder.uploadFile('Q#1?~%/report.pdf', bytes)
  await folder.uploadFile('Q1report.pdf', bytes)

  const files = "/_api/web/GetFolderByServerRelativeUrl('/sites/demo/Docs/Reports')/Files"
  assert.equal(uploads[0].url, `${files}/Add(overwrite=false,url='Q1report.pdf')`)
  assert.equal(uploads[1].url, `${files}/Add(overwrite=true,url='Q1report.pdf')`)
  assert.equal(uploads[0].data, bytes)
})

test('list attachments strip unsupported characters and preserve the item and file data', async (t) => {
  const { uploads, list } = setup(t)
  const bytes = new Uint8Array([2, 1]).buffer
  await list.addAttachment({ Id: 42 }, 'São~"#%&*:<>?\\/|{} Paulo##.txt', bytes)

  const items = "/_api/web/Lists/GetByTitle('Tasks')/Items(42)"
  assert.equal(uploads[0].url, `${items}/AttachmentFiles/Add(filename='São Paulo.txt')`)
  assert.equal(uploads[0].data, bytes)
})

test('a name with no usable characters fails before an upload is sent', async (t) => {
  const { uploads, folder, list } = setup(t)
  const bytes = new ArrayBuffer(1)
  await assert.rejects(folder.uploadFile('###', bytes), TypeError)
  await assert.rejects(list.addAttachment(1, ' ? ', bytes), TypeError)
  assert.equal(uploads.length, 0)
})
