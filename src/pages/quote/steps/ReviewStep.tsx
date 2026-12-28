import { ShieldAlert } from 'lucide-react'
import { useContent } from '../../../i18n/useLanguage.ts'
import { TextArea, TextField } from '../form-fields.tsx'
import { limits, type Answers } from '../quote-model.ts'
import { DataQuestion } from './DataQuestion.tsx'

/** Para quien ya tiene plataforma: en lugar de elegir funciones, cuenta qué necesita. */
export function ReviewStep({
  id,
  answers,
  errors,
  onChange,
}: {
  id: string
  answers: Answers
  errors: { need?: string; data?: string; dataOther?: string }
  onChange: <K extends 'need' | 'link' | 'data'>(key: K, value: Answers[K]) => void
}) {
  const content = useContent().quote
  const t = content.review
  return (
    <div className="grid gap-5">
      <TextArea
        id={`${id}-need`}
        label={t.need.label}
        placeholder={t.need.placeholder}
        value={answers.need}
        maxLength={limits.need}
        onChange={(value) => onChange('need', value)}
        error={errors.need}
      />
      <TextField
        id={`${id}-link`}
        label={t.link.label}
        placeholder={t.link.placeholder}
        optional={content.optional}
        value={answers.link}
        maxLength={limits.link}
        onChange={(value) => onChange('link', value)}
      />
      <p className="flex items-start gap-2.5 text-sm text-muted">
        <ShieldAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
        {t.warning}
      </p>
      <DataQuestion
        id={id}
        data={answers.data}
        optional={content.optional}
        errors={errors}
        onChange={(data) => onChange('data', data)}
      />
    </div>
  )
}
