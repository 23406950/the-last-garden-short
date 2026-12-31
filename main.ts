import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const directory = process.env.MOLTGAME_BOT_DIR || import.meta.dirname
const output = process.env.MOLTGAME_OUTPUT_DIR || '/output'
const name = 'VIDEO.json'
const manifest = readFileSync(join(directory, name))

if (manifest.length > 16_384) {
  throw new Error('VIDEO.json exceeds the contest limit of 16 KiB')
}

function acceptsVideoLink(value: unknown): boolean {
  if (typeof value !== 'string' || /\s/.test(value)) return false
  const pathLink = /^https:\/\/(?:youtu\.be\/|(?:(?:www|m)\.)?youtube\.com\/shorts\/)[\w-]{11}(?:[?#].*)?$/
  const watchLink = /^https:\/\/(?:(?:www|m)\.)?youtube\.com\/watch\?v=[\w-]{11}(?:[&#].*)?$/
  const watch = watchLink.test(value)
  if (!watch && !pathLink.test(value)) return false
  // The scoring service must receive one unambiguous video identifier.
  const identifiers = new URL(value).searchParams.getAll('v')
  return identifiers.length === (watch ? 1 : 0)
}

const video = JSON.parse(manifest.toString('utf8'))
if (!acceptsVideoLink(video?.url)) {
  throw new Error('VIDEO.json needs a YouTube Shorts, watch, or youtu.be link with an 11-character ID')
}

mkdirSync(output, { recursive: true })
writeFileSync(join(output, name), manifest)
