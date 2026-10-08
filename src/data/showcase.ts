// Sites built with runescapecn. To add yours, open a "Showcase submission" issue
// (https://github.com/alns0dev/runescapecn/issues/new?template=showcase.yml) or a PR adding an entry here.
export interface ShowcaseSite {
  name: string
  url: string
  description: string
  author: string
  /** Optional screenshot path under /public/showcase or an absolute URL (1200×630 works best). */
  image?: string
}

export const showcaseSites: ShowcaseSite[] = [
  {
    name: "runescapecn",
    url: "https://runescapecn.com",
    description: "The docs site itself — every page here is built with the library.",
    author: "alns0",
    image: "/ogimage.png",
  },
]

export const showcaseSubmitUrl =
  "https://github.com/alns0dev/runescapecn/issues/new?template=showcase.yml"
