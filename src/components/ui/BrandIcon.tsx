type Props = { name: 'leaf' | 'heart' | 'guests' | 'calendar' | 'phone'; className?: string }

export default function BrandIcon({ name, className }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'leaf' && <><path d="M20 3C8 2 3 7 5 14c7 5 15 0 15-11Z" /><path d="m3 21 13-13M5 17h9" /></>}
      {name === 'heart' && <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />}
      {name === 'guests' && <><circle cx="9" cy="7" r="3" /><path d="M3 21v-4a6 6 0 0 1 12 0v4M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v4M1 21h22" /></>}
      {name === 'calendar' && <><rect x="3" y="5" width="18" height="17" rx="1" /><path d="M7 2v6M17 2v6M3 10h18" /></>}
      {name === 'phone' && <><circle cx="12" cy="12" r="10" /><path d="m8 6-2 2c1 5 5 9 10 10l2-2-4-3-2 2-3-3 2-2-3-4Z" /></>}
    </svg>
  )
}
