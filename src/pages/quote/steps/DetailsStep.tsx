import { textLink } from '../../../components/ui/button-styles.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { pageHref } from '../../../lib/page-route.ts'
import { TextArea, TextField } from '../form-fields.tsx'
import { limits, type Answers } from '../quote-model.ts'

/** Paso de contacto: nombre, correo, teléfono y mensaje opcionales, y el aviso de privacidad corto, que la ley pide aquí. */
export function DetailsStep({
  id,
  answers,
  errors,
  onChange,
}: {
  id: string
  answers: Answers
  errors: { name?: string; email?: string; phone?: string }
  onChange: (key: 'name' | 'email' | 'phone' | 'message', value: string) => void
}) {
  const { quote, privacy } = useContent()
  const { details: t, optional } = quote
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <TextField
          id={`${id}-name`}
          label={t.name}
          value={answers.name}
          maxLength={limits.name}
          autoComplete="name"
          onChange={(value) => onChange('name', value)}
          error={errors.name}
        />
      </div>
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
      <TextField
        id={`${id}-phone`}
        label={t.phone}
        optional={optional}
        type="tel"
        value={answers.phone}
        maxLength={limits.phone}
        autoComplete="tel"
        onChange={(value) => onChange('phone', value)}
        error={errors.phone}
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
      <div className="text-sm sm:col-span-2">
        <p className="leading-relaxed break-words text-pretty text-muted">{privacy.short}</p>
        <a href={pageHref.privacy} className={cn(textLink, 'mt-2')}>
          {privacy.shortLink}
        </a>
      </div>
    </div>
  )
}
