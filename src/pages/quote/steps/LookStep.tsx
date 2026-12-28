import { FolderOpen } from 'lucide-react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { TextField } from '../form-fields.tsx'
import { limits, styleOrder, type Answers } from '../quote-model.ts'
import { DataQuestion } from './DataQuestion.tsx'
import { StyleCard } from './StyleCard.tsx'

interface LookStepProps {
  id: string
  answers: Answers
  /** Lo que falta decir de su información. */
  errors: { data?: string; dataOther?: string }
  onChange: <K extends keyof Answers>(key: K, value: Answers[K]) => void
}

/** Paso opcional: sus datos actuales y el diseño. Si ya tiene un diseño, no se le pregunta la estética. */
export function LookStep({ id, answers, errors, onChange }: LookStepProps) {
  const content = useContent().quote
  const t = content.look
  const kind = answers.stage === 'design' ? 'design' : 'idea'

  return (
    <div className="grid gap-8">
      <DataQuestion id={id} data={answers.data} errors={errors} onChange={(data) => onChange('data', data)} />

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
