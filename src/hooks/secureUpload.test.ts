import { describe, expect, it } from 'vitest'

import { secureUpload } from './secureUpload'

const upload = async (svg: string) => {
  const data = Buffer.from(svg)
  const file = { data, size: data.length, name: 'x.svg', mimetype: 'image/svg+xml' }
  await secureUpload({ args: {}, operation: 'create', req: { file } } as never)
  return file
}

describe('secureUpload SVG', () => {
  it('keeps the drawing and strips script, handlers and links', async () => {
    const file = await upload(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" onload="a()"><script>a()</script><a href="//x"><path d="M0 0h1"/></a><path d="M0 1h1"/></svg>',
    )
    const clean = file.data.toString()
    expect(clean).toContain('M0 1h1')
    expect(clean).not.toMatch(/script|onload|href/)
    expect(file.name).not.toBe('x.svg')
  })

  it('rejects an SVG without a size', async () => {
    await expect(upload('<svg xmlns="http://www.w3.org/2000/svg"><path/></svg>')).rejects.toThrow()
  })
})
