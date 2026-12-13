import { useState } from 'react'
import { useLanguage } from '../features/i18n/index.js'
import PageMeta from '../components/ui/PageMeta.jsx'
const initial = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  notes: '',
}
function todayISO() {
  const d = new Date()
  return (
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0')
  )
}
function validate(v, t) {
  const errors = {}
  if (!v.name.trim()) errors.name = t('reservations.errors.nameRequired')
  else if (v.name.trim().length < 2)
    errors.name = t('reservations.errors.nameTooShort')
  if (!v.phone.trim()) errors.phone = t('reservations.errors.phoneRequired')
  else if (!/^[+\d][\d\s()-]{6,}$/.test(v.phone.trim()))
    errors.phone = t('reservations.errors.phoneInvalid')
  if (!v.date) errors.date = t('reservations.errors.dateRequired')
  else if (
    !/^\d{4}-\d{2}-\d{2}$/.test(v.date) ||
    v.date < todayISO() ||
    Number.isNaN(Date.parse(v.date))
  )
    errors.date = t('reservations.errors.datePast')
  if (!v.time) errors.time = t('reservations.errors.timeRequired')
  const guests = Number(v.guests)
  if (!v.guests) errors.guests = t('reservations.errors.guestsRequired')
  else if (!Number.isInteger(guests) || guests < 1 || guests > 12)
    errors.guests = t('reservations.errors.guestsInvalid')
  return errors
}
export default function Reservations() {
  const { t, lang } = useLanguage(),
    ru = lang === 'ru'
  const [values, setValues] = useState(initial),
    [errors, setErrors] = useState({}),
    [success, setSuccess] = useState(false)
  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((v) => ({ ...v, [name]: '' }))
    setSuccess(false)
  }
  const onSubmit = (e) => {
    e.preventDefault()
    const next = validate(values, t)
    setErrors(next)
    setSuccess(Object.keys(next).length === 0)
  }
  return (
    <section className="split reserve">
      <div>
        <PageMeta
          title={ru ? 'Бронирование' : 'Reservations'}
          description={
            ru
              ? 'Демонстрационная форма бронирования концептуальной кофейни NOIR. Данные не отправляются и не сохраняются.'
              : 'A demonstration reservation form for the fictional NOIR coffee shop. No data is sent or stored.'
          }
        />
        <small>{t('nav.reservations')}</small>
        <h1>{ru ? 'Забронируйте стол' : 'Reserve a table'}</h1>
        <p className="intro">
          {ru
            ? 'Выберите дату, время и количество гостей.'
            : 'Choose a date, time and party size.'}
        </p>
        <div>
          <form onSubmit={onSubmit} noValidate aria-describedby="res-demo-note">
            <div className="pair">
              <div className="field">
                <label htmlFor="res-date">{t('reservations.date')}</label>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  min={todayISO()}
                  value={values.date}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? 'res-date-error' : undefined}
                />
                {errors.date && (
                  <span id="res-date-error" className="field-error">
                    {errors.date}
                  </span>
                )}
              </div>
              <div className="field">
                <label htmlFor="res-time">{t('reservations.time')}</label>
                <input
                  id="res-time"
                  name="time"
                  type="time"
                  value={values.time}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={errors.time ? 'res-time-error' : undefined}
                />
                {errors.time && (
                  <span id="res-time-error" className="field-error">
                    {errors.time}
                  </span>
                )}
              </div>
            </div>
            <div>
              <div className="field">
                <label htmlFor="res-guests">{t('reservations.guests')}</label>
                <input
                  id="res-guests"
                  name="guests"
                  type="number"
                  min="1"
                  max="12"
                  step="1"
                  value={values.guests}
                  onChange={onChange}
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={
                    errors.guests ? 'res-guests-error' : undefined
                  }
                />
                {errors.guests && (
                  <span id="res-guests-error" className="field-error">
                    {errors.guests}
                  </span>
                )}
              </div>
            </div>
            <div className="pair">
              <div className="field">
                <label htmlFor="res-name">{t('reservations.name')}</label>
                <input
                  id="res-name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={onChange}
                  placeholder={t('reservations.namePlaceholder')}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'res-name-error' : undefined}
                />
                {errors.name && (
                  <span id="res-name-error" className="field-error">
                    {errors.name}
                  </span>
                )}
              </div>
              <div className="field">
                <label htmlFor="res-phone">{t('reservations.phone')}</label>
                <input
                  id="res-phone"
                  name="phone"
                  type="tel"
                  value={values.phone}
                  onChange={onChange}
                  placeholder={t('reservations.phonePlaceholder')}
                  autoComplete="tel"
                  inputMode="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={
                    errors.phone ? 'res-phone-error' : undefined
                  }
                />
                {errors.phone && (
                  <span id="res-phone-error" className="field-error">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>
            <details>
              <summary>{t('reservations.notes')}</summary>{' '}
              <div>
                <div className="field">
                  <label htmlFor="res-notes">{t('reservations.notes')}</label>
                  <textarea
                    id="res-notes"
                    name="notes"
                    rows="2"
                    value={values.notes}
                    onChange={onChange}
                    placeholder={t('reservations.notesPlaceholder')}
                  />
                </div>
              </div>
            </details>{' '}
            <p id="res-demo-note" className="note">
              {t('reservations.demoNote')}
            </p>
            <div>
              <button type="submit" className="action fill">
                {t('reservations.submit')}
              </button>
            </div>
            {success && (
              <p role="status" aria-live="polite">
                {t('reservations.success')}
              </p>
            )}
          </form>
        </div>
      </div>
      <img src="/table.webp" alt="" />
    </section>
  )
}
