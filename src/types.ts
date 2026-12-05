import type { AtUriString } from "@atproto/lex"

export interface Cursors {
  all: number[]
  posts: {
    all: number[]
    ja: number[]
  }
  likes: {
    all: AtUriString[]
    posts: {
      all: string[]
      ja: string[]
    }
  }
}

export interface Posters {
  all: {
    [date: string]: Set<string>
  }
  jp: {
    [date: string]: Set<string>
  }
}

export interface imageData {
  title: string
  buffer: Buffer
  aspectRatio: {
    width: number
    height: number
  }
}
