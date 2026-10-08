import * as React from "react"

import { cn } from "@/lib/utils"

type PixelIconProps = React.SVGProps<SVGSVGElement>

// Each sprite is a 7x7 grid; "#" = filled pixel. Rendered with crispEdges so it stays pixel-sharp at any size.
function createPixelIcon(name: string, rows: string[]) {
  const d = rows
    .flatMap((row, y) =>
      [...row].map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : ""))
    )
    .join("")

  const Icon = React.forwardRef<SVGSVGElement, PixelIconProps>(
    ({ className, ...props }, ref) => (
      <svg
        ref={ref}
        viewBox="0 0 7 7"
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={cn("h-4 w-4", className)}
        {...props}
      >
        <path d={d} />
      </svg>
    )
  )
  Icon.displayName = name
  return Icon
}

const ChevronDown = createPixelIcon("ChevronDown", [
  ".......",
  ".......",
  "#######",
  ".#####.",
  "..###..",
  "...#...",
  ".......",
])

const ChevronUp = createPixelIcon("ChevronUp", [
  ".......",
  "...#...",
  "..###..",
  ".#####.",
  "#######",
  ".......",
  ".......",
])

const ChevronRight = createPixelIcon("ChevronRight", [
  "..#....",
  "..##...",
  "..###..",
  "..####.",
  "..###..",
  "..##...",
  "..#....",
])

const ChevronLeft = createPixelIcon("ChevronLeft", [
  "....#..",
  "...##..",
  "..###..",
  ".####..",
  "..###..",
  "...##..",
  "....#..",
])

const X = createPixelIcon("X", [
  "##...##",
  "###.###",
  ".#####.",
  "..###..",
  ".#####.",
  "###.###",
  "##...##",
])

const Check = createPixelIcon("Check", [
  "......#",
  ".....##",
  "#...##.",
  "##.##..",
  ".###...",
  "..#....",
  ".......",
])

const Dot = createPixelIcon("Dot", [
  ".......",
  ".......",
  "..###..",
  "..###..",
  "..###..",
  ".......",
  ".......",
])

const MoreHorizontal = createPixelIcon("MoreHorizontal", [
  ".......",
  ".......",
  ".......",
  "#..#..#",
  ".......",
  ".......",
  ".......",
])

export {
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
  Dot,
  MoreHorizontal,
}
