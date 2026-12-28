import { useContent } from '../../../i18n/useLanguage.ts'
import { OptionGrid, TextField } from '../form-fields.tsx'
import { answerData, dataSourceOrder, limits, toggleDataSource, type DataTransfer } from '../quote-model.ts'

const answerOrder = ['no', 'yes'] as const

/** ¿Necesita que pase su información actual? Si dice que sí, dónde la tiene. Sale en los dos caminos. */
export function DataQuestion({
  id,
  data,
  optional,
  errors,
  onChange,
}: {
  /** Prefijo de los ids: si falta algo, el formulario manda el foco a `${id}-data` o `${id}-dataOther`. */
  id: string
  data: DataTransfer
  /** "Opcional", donde el paso no lo dice ya en su encabezado. */
  optional?: string
  errors: { data?: string; dataOther?: string }
  onChange: (data: DataTransfer) => void
}) {
  const t = useContent().quote.data
  const answer = data.needed === null ? null : data.needed ? 'yes' : 'no'

  return (
    <fieldset
      aria-labelledby={`${id}-data-title`}
      className="min-w-0 rounded-3xl border border-line bg-surface p-5 sm:p-6"
    >
      <h4 id={`${id}-data-title`} className="text-lg font-bold text-pretty text-ink">
        {t.question}
        {optional && <span className="text-sm font-normal text-muted"> ({optional.toLowerCase()})</span>}
      </h4>
      <div className="mt-4">
        <OptionGrid
          type="radio"
          id={`${id}-needed`}
          className="grid-cols-2"
          order={answerOrder}
          textOf={(value) => ({ label: t[value] })}
          isChecked={(value) => answer === value}
          onToggle={(value) => onChange(answerData(data, value === 'yes'))}
        />
      </div>

      {data.needed && (
        <fieldset
          aria-labelledby={`${id}-which-title`}
          className="mt-5 min-w-0 border-t border-line pt-5 motion-safe:animate-fade-up"
        >
          <h5 id={`${id}-which-title`} className="mb-3 text-sm font-semibold text-ink-soft">
            {t.which}
          </h5>
          <OptionGrid
            type="checkbox"
            id={`${id}-data`}
            order={dataSourceOrder}
            textOf={(source) => ({ label: t.options[source] })}
            isChecked={(source) => data.sources.includes(source)}
            onToggle={(source) => onChange(toggleDataSource(data, source))}
            error={errors.data}
          />
          {data.sources.includes('other') && (
            <div className="mt-4 motion-safe:animate-fade-up">
              <TextField
                id={`${id}-dataOther`}
                label={t.other.label}
                placeholder={t.other.placeholder}
                value={data.other}
                maxLength={limits.dataOther}
                onChange={(other) => onChange({ ...data, other })}
                error={errors.dataOther}
              />
            </div>
          )}
        </fieldset>
      )}
    </fieldset>
  )
}
