import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, Mail } from "lucide-react"

import { useHead } from "@/hooks/use-head"
import { SiteNavLinks } from "@/components/site-nav-links"
import { SiteFooter } from "@/components/site-footer"
import { showcaseSites, showcaseSubmitUrl } from "@/data/showcase"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toaster } from "@/components/ui/toaster"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/use-toast"

type Author = {
  name: string
  initials: string
  combat: number
  total: number
}

type NewsArticle = {
  id: string
  tag: string
  tagVariant: "default" | "destructive" | "success" | "outline"
  title: string
  excerpt: string
  author: Author
  date: string
}

const featured = {
  tag: "Breaking",
  title: "Wilderness Boss Rework Goes Live",
  excerpt:
    "Three new bosses stalk the deep Wilderness this week, each with revamped loot tables, fresh escape mechanics, and a chance at the elusive Voidwaker shards. Bring a friend — or a teleport tab.",
}

const newsArticles: NewsArticle[] = [
  {
    id: "leagues",
    tag: "Update",
    tagVariant: "default",
    title: "Leagues V: Date Announced",
    excerpt:
      "Jagex confirms the next seasonal mode lands this summer with a brand new relic system and region unlocks.",
    author: { name: "Zezima", initials: "ZZ", combat: 126, total: 2277 },
    date: "23 May",
  },
  {
    id: "ge",
    tag: "Economy",
    tagVariant: "success",
    title: "Bond Prices Hit Record Low",
    excerpt:
      "A flood of supply sent membership bonds tumbling on the Grand Exchange. We break down what it means for ironmen.",
    author: { name: "B0aty", initials: "BO", combat: 123, total: 2104 },
    date: "22 May",
  },
  {
    id: "pvp",
    tag: "Warning",
    tagVariant: "destructive",
    title: "Bounty Hunter Scams Resurface",
    excerpt:
      "A new wave of trust trades is sweeping the Wilderness. Keep your skull up and your wealth in the bank.",
    author: { name: "Framed", initials: "FR", combat: 112, total: 1899 },
    date: "21 May",
  },
]

const trending = [
  "Voidwaker",
  "Leagues V relics",
  "Tombs of Amascut",
  "Sailing skill",
  "Colosseum",
  "Bond prices",
]

const pollResults: {
  option: string
  votes: number
  pct: number
  variant: "default" | "yellow" | "orange" | "red"
}[] = [
  { option: "More boss content", votes: 4120, pct: 47, variant: "default" },
  { option: "A brand new skill", votes: 2890, pct: 33, variant: "yellow" },
  { option: "Quest expansions", votes: 1180, pct: 13, variant: "orange" },
  { option: "PvP overhaul", votes: 610, pct: 7, variant: "red" },
]

const faqs = [
  {
    q: "Is Gielinor Times affiliated with Jagex?",
    a: "No. This is a fictional fan-site used purely to demonstrate the runescapecn component library composed into a real-feeling page.",
  },
  {
    q: "Which components are on this page?",
    a: "Navigation Menu, Breadcrumb, Card, Badge, Button, Avatar, Hover Card, Tabs, Table, Progress, Accordion, Label, Input, Checkbox, Toast, Tooltip, and Separator — all from runescapecn.",
  },
  {
    q: "Can I build something like this?",
    a: "Yes. Install the base style and any components from the registry, then compose them exactly like you would with shadcn/ui.",
  },
]

function GielinorTimes() {
  const { toast } = useToast()
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !consent) {
      toast({
        variant: "destructive",
        title: "Almost there",
        description: "Enter your email and accept updates to subscribe.",
      })
      return
    }
    toast({
      variant: "success",
      title: "Subscribed to Gielinor Times!",
      description: `Issue #412 is on its way to ${email}.`,
    })
    setEmail("")
    setConsent(false)
  }

  return (
    <div className="rs-stone-bg p-4 md:p-8 space-y-8">
      {/* Masthead */}
      <header className="flex flex-col items-center gap-2 border-b-2 border-black pb-6 text-center">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl md:text-6xl text-rs-gold normal-case font-[family-name:var(--font-rs-quill-caps)]">
            Gielinor Times
          </h1>
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Badge variant="outline" className="cursor-help">
                  Issue #412
                </Badge>
              </span>
            </TooltipTrigger>
            <TooltipContent side="top">
              <p>Published 23 May 2026</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <p className="text-base text-rs-brown-light font-[family-name:var(--font-rs-quill)] normal-case">
          Your weekly dispatch from across the realm of Gielinor.
        </p>
      </header>

      {/* Site nav */}
      <div className="flex flex-col gap-3">
        <NavigationMenu className="mx-auto">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink className={navigationMenuTriggerStyle()} href="#">
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[360px] gap-2 p-4 md:grid-cols-2">
                  {["Combat Training", "Money Making", "Quest Walkthroughs", "Skilling Routes"].map(
                    (g) => (
                      <li key={g}>
                        <NavigationMenuLink
                          href="#"
                          className="block px-2 py-1.5 text-sm text-rs-orange hover:text-rs-yellow transition-none"
                        >
                          {g}
                        </NavigationMenuLink>
                      </li>
                    )
                  )}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Community</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[300px] gap-2 p-4">
                  {["Forums", "Clan Directory", "Events Calendar", "Hall of Fame"].map((c) => (
                    <li key={c}>
                      <NavigationMenuLink
                        href="#"
                        className="block px-2 py-1.5 text-sm text-rs-orange hover:text-rs-yellow transition-none"
                      >
                        {c}
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink className={navigationMenuTriggerStyle()} href="#">
                Wiki
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <Breadcrumb className="mx-auto">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Community</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Latest Issue</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* Hero / featured story */}
      <Card>
        <CardContent className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between p-6">
          <div className="space-y-3">
            <Badge variant="destructive">{featured.tag}</Badge>
            <h2 className="text-2xl md:text-3xl text-rs-gold uppercase font-[family-name:var(--font-rs-bold)]">
              {featured.title}
            </h2>
            <p className="max-w-2xl text-base text-rs-orange leading-relaxed">
              {featured.excerpt}
            </p>
          </div>
          <Button size="lg" className="shrink-0">
            Read Full Story
            <ArrowRight className="h-5 w-5" />
          </Button>
        </CardContent>
      </Card>

      {/* Latest news grid */}
      <section className="space-y-4">
        <h2 className="text-xl text-rs-gold uppercase font-[family-name:var(--font-rs-bold)]">
          Latest News
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {newsArticles.map((article) => (
            <Card key={article.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={article.tagVariant}>{article.tag}</Badge>
                  <span className="text-xs text-rs-brown-light uppercase">
                    {article.date}
                  </span>
                </div>
                <CardTitle className="pt-1">{article.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-rs-orange leading-relaxed">
                  {article.excerpt}
                </p>
              </CardContent>
              <CardFooter className="justify-between">
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <button className="flex items-center gap-2 cursor-help">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {article.author.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-rs-brown-light">
                        {article.author.name}
                      </span>
                    </button>
                  </HoverCardTrigger>
                  <HoverCardContent>
                    <div className="space-y-1">
                      <p className="text-rs-gold font-[family-name:var(--font-rs-bold)] uppercase">
                        {article.author.name}
                      </p>
                      <p className="text-sm text-rs-orange">
                        Combat Level: {article.author.combat}
                      </p>
                      <p className="text-sm text-rs-orange">
                        Total Level: {article.author.total}
                      </p>
                    </div>
                  </HoverCardContent>
                </HoverCard>
                <Button variant="link" size="sm" className="px-0">
                  Read more
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Tabs: stories / trending / poll */}
      <section className="space-y-4">
        <h2 className="text-xl text-rs-gold uppercase font-[family-name:var(--font-rs-bold)]">
          The Buzz
        </h2>
        <Tabs defaultValue="poll">
          <TabsList>
            <TabsTrigger value="stories">Top Stories</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
            <TabsTrigger value="poll">Community Poll</TabsTrigger>
          </TabsList>

          <TabsContent value="stories">
            <ol className="space-y-2 text-base text-rs-orange">
              {[
                "Voidwaker drops spike after rework",
                "Player completes Inferno on a fresh account",
                "GE tax change sparks debate",
                "World 420 hits population cap again",
              ].map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="text-rs-gold font-[family-name:var(--font-rs-bold)]">
                    {i + 1}.
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </TabsContent>

          <TabsContent value="trending">
            <div className="flex flex-wrap gap-2">
              {trending.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="poll">
            <p className="mb-3 text-sm text-rs-brown-light">
              What should the next big game update bring?
            </p>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Option</TableHead>
                  <TableHead className="w-[45%]">Share</TableHead>
                  <TableHead className="text-right">Votes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pollResults.map((row) => (
                  <TableRow key={row.option}>
                    <TableCell className="text-rs-gold">{row.option}</TableCell>
                    <TableCell>
                      <Progress
                        variant={row.variant}
                        value={row.pct}
                        max={100}
                        label={`${row.pct}%`}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      {row.votes.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={2}>Total votes</TableCell>
                  <TableCell className="text-right">8,800</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </TabsContent>
        </Tabs>
      </section>

      {/* FAQ */}
      <section className="space-y-4">
        <h2 className="text-xl text-rs-gold uppercase font-[family-name:var(--font-rs-bold)]">
          Reader Questions
        </h2>
        <div className="border-2 border-black bg-rs-brown-dark/40">
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`faq-${i}`}>
                <AccordionTrigger>{faq.q}</AccordionTrigger>
                <AccordionContent>{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Newsletter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-rs-gold" />
            Subscribe to the Scroll
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col gap-4 md:flex-row md:items-end"
          >
            <div className="flex-1 space-y-2">
              <Label htmlFor="newsletter-email">Email Address</Label>
              <Input
                id="newsletter-email"
                type="email"
                placeholder="zezima@gielinor.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button type="submit" className="shrink-0">
              Subscribe
            </Button>
          </form>
          <div className="mt-3 flex items-center gap-2">
            <Checkbox
              id="newsletter-consent"
              checked={consent}
              onCheckedChange={(v) => setConsent(v === true)}
            />
            <Label htmlFor="newsletter-consent" className="normal-case">
              Send me weekly updates from Gielinor Times
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Inner footer */}
      <div className="space-y-3 pt-2">
        <Separator />
        <p className="text-center text-xs text-rs-brown-light normal-case">
          © Gielinor Times — a fictional fan-site built entirely with{" "}
          <span className="text-rs-orange">runescapecn</span> components.
        </p>
      </div>
    </div>
  )
}

function ShowcasePage() {
  useHead(
    "Showcase",
    "Sites built with runescapecn, the Old School RuneScape UI component library — plus a full OSRS fan-site demo. Submit your own site to be featured."
  )

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-rs-brown-dark flex flex-col">
        <header className="sticky top-0 z-50 border-b-2 border-black bg-rs-brown-dark">
          <div className="max-w-[1400px] mx-auto flex items-center justify-between h-14 px-4 md:px-8">
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.svg" alt="runescapecn" className="h-7" />
            </Link>
            <SiteNavLinks />
          </div>
        </header>

        <main className="flex-1">
          {/* Intro */}
          <section className="max-w-[1100px] mx-auto px-4 md:px-8 pt-12 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl text-rs-gold font-[family-name:var(--font-rs-bold)] mb-3">
                  Showcase
                </h1>
                <p className="max-w-2xl text-lg text-rs-brown-light leading-relaxed">
                  Sites built with runescapecn. Built something? Submit it and
                  it will show up here.
                </p>
              </div>
              <Button asChild>
                <a href={showcaseSubmitUrl} target="_blank" rel="noopener noreferrer">
                  Submit Your Site
                </a>
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {showcaseSites.map((site) => (
                <a
                  key={site.url}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <Card className="h-full group-hover:brightness-110">
                    {site.image && (
                      <img
                        src={site.image}
                        alt={`${site.name} screenshot`}
                        loading="lazy"
                        className="aspect-[1200/630] w-full border-b-2 border-black object-cover"
                      />
                    )}
                    <CardHeader>
                      <CardTitle className="group-hover:text-rs-yellow">{site.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <p className="text-base text-rs-orange">{site.description}</p>
                      <p className="text-sm text-rs-brown-light">by {site.author}</p>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </section>

          <section className="max-w-[1100px] mx-auto px-4 md:px-8 pt-10 pb-6">
            <h2 className="text-2xl text-rs-gold font-[family-name:var(--font-rs-bold)] mb-3">
              Demo: Gielinor Times
            </h2>
            <p className="max-w-2xl text-lg text-rs-brown-light leading-relaxed">
              A complete fan-site —{" "}
              <span className="text-rs-orange">Gielinor Times</span> — composed
              entirely from runescapecn components. Everything below the browser
              bar is the library doing real work: navigation, cards, tables,
              tabs, forms, and more.
            </p>
          </section>

          {/* Faux-browser frame */}
          <section className="max-w-[1100px] mx-auto px-4 md:px-8 pb-20">
            <div className="border-2 border-black shadow-[inset_-1px_-1px_0_rgba(0,0,0,0.5),inset_1px_1px_0_rgba(255,255,255,0.08),6px_6px_0_rgba(0,0,0,0.4)]">
              {/* Browser title bar */}
              <div className="flex items-center gap-3 border-b-2 border-black bg-rs-brown-medium px-3 py-2">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 border border-black bg-rs-red" />
                  <span className="h-3 w-3 border border-black bg-rs-yellow" />
                  <span className="h-3 w-3 border border-black bg-rs-green" />
                </div>
                <div className="flex-1 rs-border-inset bg-rs-brown-dark px-3 py-1 text-sm text-rs-brown-light font-[family-name:var(--font-rs)] truncate">
                  https://gielinor-times.com
                </div>
              </div>

              {/* The demo site */}
              <GielinorTimes />
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
      <Toaster />
    </TooltipProvider>
  )
}

export { ShowcasePage }
