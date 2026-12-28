import { useContent } from '../../../i18n/useLanguage.ts'
import { TextArea, TextField } from '../form-fields.tsx'
import { limits, type Answers } from '../quote-model.ts'

/** Paso de contacto: nombre, correo y un mensaje opcional. */
export function DetailsStep({
  id,
  answers,
  errors,
  onChange,
}: {
  id: string
  answers: Answers
  errors: { name?: string; email?: string }
  onChange: (key: 'name' | 'email' | 'message', value: string) => void
}) {
  const { details: t, optional } = useContent().quote
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <TextField
        id={`${id}-name`}
        label={t.name}
        value={answers.name}
        maxLength={limits.name}
        autoComplete="name"
        onChange={(value) => onChange('name', value)}
        error={errors.name}
      />
      <TextField
        id={`${id}-email`}
        label={t.email}
        type="email"
        value={answers.email}
        maxLength={limits.email}
        autoComplete="email"
        onChange={(value) => onChange('email', value)}
        error={errors.email}
      />
      <div className="sm:col-span-2">
        <TextArea
          id={`${id}-message`}
          label={t.message}
          placeholder={t.messagePlaceholder}
          optional={optional}
          value={answers.message}
          maxLength={limits.message}
          onChange={(value) => onChange('message', value)}
        />
      </div>
    </div>
  )
}
