import { NextRequest, NextResponse } from "next/server"

interface LinkPreview {
  title: string
  description: string
  image: string
  favicon: string
  domain: string
}

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url")
  if (!url) {
    return NextResponse.json({ error: "url parameter required" }, { status: 400 })
  }

  try {
    new URL(url)
  } catch {
    return NextResponse.json({ error: "invalid url" }, { status: 400 })
  }

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "TinyBoard/1.0 (link-preview)" },
      signal: AbortSignal.timeout(5000),
    })
    const html = await res.text()
    const domain = new URL(url).hostname

    const preview: LinkPreview = {
      title: extract(html, [
        /property="og:title"\s+content="([^"]*)"/,
        /name="twitter:title"\s+content="([^"]*)"/,
        /<title[^>]*>([^<]*)<\/title>/,
      ]) || domain,
      description: extract(html, [
        /property="og:description"\s+content="([^"]*)"/,
        /name="description"\s+content="([^"]*)"/,
      ]) || "",
      image: resolveUrl(url, extract(html, [
        /property="og:image"\s+content="([^"]*)"/,
        /name="twitter:image"\s+content="([^"]*)"/,
      ])),
      favicon: resolveUrl(url, extract(html, [
        /rel="icon"\s+href="([^"]*)"/,
        /rel="shortcut icon"\s+href="([^"]*)"/,
      ])) || `https://www.google.com/s2/favicons?domain=${domain}&sz=32`,
      domain,
    }

    return NextResponse.json(preview)
  } catch {
    const domain = new URL(url).hostname
    return NextResponse.json({
      title: domain,
      description: "",
      image: "",
      favicon: `https://www.google.com/s2/favicons?domain=${domain}&sz=32`,
      domain,
    })
  }
}

function extract(html: string, patterns: RegExp[]): string {
  for (const pattern of patterns) {
    const match = html.match(pattern)
    if (match?.[1]) return decodeEntities(match[1].trim())
  }
  return ""
}

function resolveUrl(base: string, path: string): string {
  if (!path) return ""
  if (path.startsWith("http")) return path
  try {
    return new URL(path, base).href
  } catch {
    return ""
  }
}

function decodeEntities(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}
