import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
})

const terminalLanguages = new Set(['bash', 'sh', 'shell', 'zsh', 'shell-session', 'console', 'python'])
const videoShortcodeRegexp = /@\[video\]\((https?:\/\/[^\s)]+)\)/gi
const iframeEmbedRegexp = /<iframe\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1[^>]*>(?:\s*<\/iframe>)?/gis

md.renderer.rules.fence = (tokens, index) => {
  const token = tokens[index]
  const info = token.info ? md.utils.unescapeAll(token.info).trim() : ''
  const language = info.split(/\s+/g)[0]
  const escapedContent = md.utils.escapeHtml(token.content)
  const languageClass = language ? `language-${language}` : ''
  const preClass = terminalLanguages.has(language) ? 'md-fence md-fence-terminal' : 'md-fence'
  const wrapperClass = terminalLanguages.has(language) ? 'md-code-block md-code-block-terminal' : 'md-code-block'
  const dataLang = language || 'text'

  return `<div class="${wrapperClass}" data-lang="${dataLang}"><button class="md-copy-button" type="button">Copy</button><pre class="${preClass}" data-lang="${dataLang}"><code class="${languageClass}">${escapedContent}</code></pre></div>\n`
}

const defaultLinkOpenRenderer = md.renderer.rules.link_open || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  token.attrSet('target', '_blank')
  token.attrSet('rel', 'noopener noreferrer')
  return defaultLinkOpenRenderer(tokens, idx, options, env, self)
}

const defaultImageRenderer = md.renderer.rules.image || ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options))

md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  token.attrSet('loading', 'lazy')
  token.attrSet('decoding', 'async')
  token.attrJoin('class', 'md-article-image')
  return defaultImageRenderer(tokens, idx, options, env, self)
}

const normalizeInputUrl = (rawUrl = '') => {
  const trimmed = rawUrl.trim()
  if (trimmed.startsWith('//')) {
    return `https:${trimmed}`
  }

  return trimmed
}

const getVideoEmbedUrl = (rawUrl) => {
  try {
    const normalizedRawUrl = normalizeInputUrl(rawUrl)
    const url = new URL(normalizedRawUrl)
    const host = url.hostname.replace(/^www\./, '')

    if (host === 'player.bilibili.com' && /\/player\.html$/i.test(url.pathname)) {
      const bvid = url.searchParams.get('bvid')
      const aid = url.searchParams.get('aid')
      const cid = url.searchParams.get('cid')
      const page = url.searchParams.get('page') || url.searchParams.get('p') || '1'
      const params = new URLSearchParams()

      if (bvid) {
        params.set('bvid', bvid)
      }

      if (aid) {
        params.set('aid', aid)
      }

      if (cid) {
        params.set('cid', cid)
      }

      params.set('page', page)

      return `https://player.bilibili.com/player.html?${params.toString()}`
    }

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0]
      return id ? `https://www.youtube.com/embed/${id}` : null
    }

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const watchId = url.searchParams.get('v')
      if (watchId) {
        return `https://www.youtube.com/embed/${watchId}`
      }

      const shortsMatch = url.pathname.match(/^\/shorts\/([^/?#]+)/)
      if (shortsMatch?.[1]) {
        return `https://www.youtube.com/embed/${shortsMatch[1]}`
      }
    }

    if (host.endsWith('bilibili.com')) {
      const bvidMatch = url.pathname.match(/\/video\/(BV[0-9A-Za-z]+)/)
      if (bvidMatch?.[1]) {
        return `https://player.bilibili.com/player.html?bvid=${bvidMatch[1]}&page=1`
      }

      const aidMatch = url.pathname.match(/\/video\/av(\d+)/i)
      if (aidMatch?.[1]) {
        return `https://player.bilibili.com/player.html?aid=${aidMatch[1]}&page=1`
      }
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const vimeoMatch = url.pathname.match(/\/(\d+)(?:$|\/)/)
      if (vimeoMatch?.[1]) {
        return `https://player.vimeo.com/video/${vimeoMatch[1]}`
      }
    }
  } catch {
    return null
  }

  return null
}

const injectVideoTokens = (source = '') => {
  const tokenMap = new Map()
  let tokenIndex = 0

  const makeToken = (url) => {
    // Use markdown-safe plain token text to avoid emphasis parsing.
    const token = `MDVIDEOTOKEN${tokenIndex}END`
    tokenMap.set(token, url)
    tokenIndex += 1
    return token
  }

  let normalized = source.replace(iframeEmbedRegexp, (matched, _, src) => {
    const normalizedSrc = normalizeInputUrl(src)
    if (!getVideoEmbedUrl(normalizedSrc)) {
      return matched
    }

    return makeToken(normalizedSrc)
  })

  normalized = normalized.replace(videoShortcodeRegexp, (_, url) => makeToken(url))

  normalized = normalized.replace(/^(https?:\/\/[^\s]+)$/gim, (line) => {
    const trimmed = line.trim()
    if (!getVideoEmbedUrl(trimmed)) {
      return line
    }

    return makeToken(trimmed)
  })

  return { normalized, tokenMap }
}

const renderVideoBlock = (rawUrl) => {
  const normalizedRawUrl = normalizeInputUrl(rawUrl)
  const embedUrl = getVideoEmbedUrl(normalizedRawUrl)
  const safeRawUrl = md.utils.escapeHtml(normalizedRawUrl)

  if (!embedUrl) {
    return `<p><a href="${safeRawUrl}" target="_blank" rel="noopener noreferrer">${safeRawUrl}</a></p>`
  }

  const safeEmbedUrl = md.utils.escapeHtml(embedUrl)

  return `<figure class="md-video"><iframe src="${safeEmbedUrl}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><figcaption><a href="${safeRawUrl}" target="_blank" rel="noopener noreferrer">${safeRawUrl}</a></figcaption></figure>`
}

const escapeForRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const renderMarkdown = (source = '') => {
  const { normalized, tokenMap } = injectVideoTokens(source)
  let html = md.render(normalized)

  tokenMap.forEach((url, token) => {
    const videoBlockHtml = renderVideoBlock(url)
    const tokenPattern = escapeForRegExp(token)
    html = html.replace(new RegExp(`<p>\\s*${tokenPattern}\\s*</p>`, 'g'), videoBlockHtml)
    html = html.replace(new RegExp(tokenPattern, 'g'), videoBlockHtml)
  })

  return html
}
