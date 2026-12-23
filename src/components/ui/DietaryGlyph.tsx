import type { DietaryFlag } from '@/data/menu'

type Props = {
  type: DietaryFlag
  vegLabel: string
  spicyLabel: string
}

const Leaf = ({ title }: { title: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-label={title}
    role="img"
    className="text-leaf flex-shrink-0"
  >
    <title>{title}</title>
    <path
      d="M20 3C8 2 3 7 5 14c7 5 15 0 15-11Z"
    />
    <path
      d="m3 21 13-13M5 17h9"
    />
  </svg>
)

const Chili = ({ title }: { title: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-label={title}
    role="img"
    className="text-chili flex-shrink-0"
  >
    <title>{title}</title>
    <path
      d="M13 11a4 4 0 0 1 8 0c0 6-6 10-18 10 6-2 10-5 10-10Z"
    />
    <path d="M17 7c0-2 1-3 3-4M13.5 9c2 .8 4.5 .8 7 0" />
  </svg>
)

export default function DietaryGlyph({ type, vegLabel, spicyLabel }: Props) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {(type === 'veg' || type === 'veg-spicy') && <Leaf title={vegLabel} />}
      {(type === 'spicy' || type === 'veg-spicy') && <Chili title={spicyLabel} />}
    </span>
  )
}
