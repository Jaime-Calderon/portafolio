import { site } from '../../content/index.ts'

/** Monograma con tus iniciales sobre el degradado de marca. */
export function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-9 items-center justify-center rounded-xl bg-brand text-sm font-extrabold tracking-tight text-white shadow-md shadow-violet-600/30"
    >
      {site.initials}
    </span>
  )
}
