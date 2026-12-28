import { FolderOpen, Sparkles } from 'lucide-react'
import type { QuoteStyle } from '../../content/index.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { DataQuestion } from './DataQuestion.tsx'
import { CheckMark, TextField } from './form-fields.tsx'
import { limits, styleOrder, type Answers } from './quote-model.ts'

interface LookStepProps {
  id: string
  answers: Answers
  /** Falta decir dónde tiene su información. */
  error?: string
  onChange: <K extends keyof Answers>(key: K, value: Answers[K]) => void
}

/** Paso opcional: sus datos actuales y el diseño. Si ya tiene un diseño, no se le pregunta la estética. */
export function LookStep({ id, answers, error, onChange }: LookStepProps) {
  const content = useContent().quote
  const t = content.look
  const kind = answers.stage === 'design' ? 'design' : 'idea'

  return (
    <div className="grid gap-8">
      <DataQuestion id={id} data={answers.data} error={error} onChange={(data) => onChange('data', data)} />

      {kind === 'idea' && (
        <fieldset aria-labelledby={`${id}-style-title`} className="min-w-0">
          <h4 className="text-lg font-bold text-ink">{t.picture}</h4>
          <h5 id={`${id}-style-title`} className="mt-2 text-sm font-semibold text-ink-soft">
            {t.style.title}
          </h5>
          <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {styleOrder.map((style) => (
              <StyleCard
                key={style}
                name={`${id}-style`}
                style={style}
                checked={answers.style === style}
                onSelect={() => onChange('style', style)}
              />
            ))}
          </div>
        </fieldset>
      )}

      <TextField
        id={`${id}-notes`}
        label={t.notes[kind].label}
        placeholder={t.notes[kind].placeholder}
        optional={content.optional}
        value={answers.notes}
        maxLength={limits.notes}
        onChange={(value) => onChange('notes', value)}
      />

      <p className="flex gap-4 rounded-2xl border border-accent/40 bg-accent-soft p-5 text-sm leading-relaxed font-medium text-pretty text-ink-soft">
        <FolderOpen aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
        {t.material}
      </p>
    </div>
  )
}

// ─── Muestras de cada estética ───

/** Colores de las muestras. Son ejemplos de otros sitios, por eso no usan la paleta de este. */
const samples: Record<Exclude<QuoteStyle, 'open'>, { page: string; block: string; text: string; button: string }> = {
  minimal: { page: 'bg-white', block: 'bg-zinc-100', text: 'bg-zinc-800', button: 'bg-zinc-900 rounded-sm' },
  colorful: { page: 'bg-amber-200', block: 'bg-pink-400 rounded-2xl', text: 'bg-violet-700', button: 'bg-teal-500 rounded-full' },
  elegant: { page: 'bg-neutral-950', block: 'bg-neutral-800', text: 'bg-amber-100', button: 'border border-amber-300' },
  warm: { page: 'bg-orange-50', block: 'bg-orange-200 rounded-lg', text: 'bg-stone-700', button: 'bg-orange-800 rounded-md' },
  serious: { page: 'bg-slate-100', block: 'bg-blue-900', text: 'bg-slate-700', button: 'bg-blue-700 rounded-sm' },
}

function StyleCard({
  name,
  style,
  checked,
  onSelect,
}: {
  name: string
  style: QuoteStyle
  checked: boolean
  onSelect: () => void
}) {
  const text = useContent().quote.look.style.options[style]
  return (
    <label
      className={cn(
        'flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-sm font-medium transition-colors',
        'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent',
        checked
          ? 'border-accent bg-accent-soft text-accent-soft-ink'
          : 'border-line bg-surface-muted/40 text-ink hover:border-accent',
      )}
    >
      <input type="radio" name={name} checked={checked} onChange={onSelect} className="sr-only" />
      <StyleSample style={style} />
      <span className="flex items-start gap-2.5 p-3 sm:gap-3 sm:p-4">
        <CheckMark checked={checked} round />
        <span className="min-w-0">
          <span className="block">{text.label}</span>
          <span className="mt-0.5 block text-xs font-normal text-muted">{text.hint}</span>
        </span>
      </span>
    </label>
  )
}

/** Una página en miniatura: título, texto, botón e imagen. */
function StyleSample({ style }: { style: QuoteStyle }) {
  if (style === 'open') {
    return (
      <span aria-hidden="true" className="flex h-24 items-center justify-center bg-brand text-white">
        <Sparkles className="size-7" />
      </span>
    )
  }
  const { page, block, text, button } = samples[style]
  return (
    <span aria-hidden="true" className={cn('grid h-24 grid-cols-[1fr_2.75rem] items-center gap-3 px-4', page)}>
      <span className="grid gap-1.5">
        <span className={cn('h-2 w-4/5 rounded-full', text)} />
        <span className={cn('h-1.5 w-full rounded-full opacity-40', text)} />
        <span className={cn('h-1.5 w-2/3 rounded-full opacity-40', text)} />
        <span className={cn('mt-1.5 h-3.5 w-10', button)} />
      </span>
      <span className={cn('h-14', block)} />
    </span>
  )
}
