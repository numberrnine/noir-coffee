import { useState } from 'react'
import { useLanguage } from '../features/i18n/index.js'
import PageTitle from '../components/ui/PageTitle.jsx'
import styles from './pages.module.css'

const initial = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  notes: '',
}

function localTodayISO() {
  const now = new Date()
  const yyyy = now.getFullYear()
  const mm = String(now.getMonth() + 1).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

function validate(values, t) {
  const errors = {}
  if (!values.name.trim()) errors.name = t('reservations.errors.nameRequired')
  else if (values.name.trim().length < 2) errors.name = t('reservations.errors.nameTooShort')

  if (!values.phone.trim()) errors.phone = t('reservations.errors.phoneRequired')
  else if (!/^[+\d][\d\s()-]{6,}$/.test(values.phone.trim()))
    errors.phone = t('reservations.errors.phoneInvalid')

  if (!values.date) errors.date = t('reservations.errors.dateRequired')
  else {
    const todayISO = localTodayISO()
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || values.date < todayISO)
      errors.date = t('reservations.errors.datePast')
  }

  if (!values.time) errors.time = t('reservations.errors.timeRequired')

  const guestsNum = Number(values.guests)
  if (!values.guests) errors.guests = t('reservations.errors.guestsRequired')
  else if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 12)
    errors.guests = t('reservations.errors.guestsInvalid')

  return errors
}

export default function Reservations() {
  const { t } = useLanguage()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setSuccess(false)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const next = validate(values, t)
    setErrors(next)
    if (Object.keys(next).length === 0) {
      // Демонстрация: данные никуда не отправляются и не сохраняются.
      setSuccess(true)
      setValues(initial)
    }
  }

  return (
    <div className={`container ${styles.page}`}>
      <PageTitle
        eyebrow="NOIR"
        title={t('reservations.title')}
        lead={t('reservations.subtitle')}
      />

      <div className={styles.formWrap}>
        <form
          className={styles.formGrid}
          onSubmit={onSubmit}
          noValidate
          aria-describedby="res-demo-note"
        >
          <div className={styles.formRow}>
            <div className="field">
              <label htmlFor="res-name">{t('reservations.name')}</label>
              <input
                id="res-name"
                name="name"
                type="text"
                value={values.name}
                onChange={onChange}
                placeholder={t('reservations.namePlaceholder')}
                autoComplete="off"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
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
                autoComplete="off"
                inputMode="tel"
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className="field">
              <label htmlFor="res-date">{t('reservations.date')}</label>
              <input
                id="res-date"
                name="date"
                type="date"
                value={values.date}
                onChange={onChange}
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>

            <div className="field">
              <label htmlFor="res-time">{t('reservations.time')}</label>
              <input
                id="res-time"
                name="time"
                type="time"
                value={values.time}
                onChange={onChange}
              />
              {errors.time && <span className="field-error">{errors.time}</span>}
            </div>
          </div>

          <div className={`${styles.formRow} ${styles['formRow--wide']}`}>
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
                placeholder={t('reservations.guestsPlaceholder')}
                inputMode="numeric"
              />
              {errors.guests && <span className="field-error">{errors.guests}</span>}
            </div>
          </div>

          <div className={`${styles.formRow} ${styles['formRow--wide']}`}>
            <div className="field">
              <label htmlFor="res-notes">{t('reservations.notes')}</label>
              <textarea
                id="res-notes"
                name="notes"
                rows="4"
                value={values.notes}
                onChange={onChange}
                placeholder={t('reservations.notesPlaceholder')}
              />
            </div>
          </div>

          <p id="res-demo-note" className={styles.formNote}>
            {t('reservations.demoNote')}
          </p>

          <div>
            <button type="submit" className="btn btn--solid">{t('reservations.submit')}</button>
          </div>

          {success && (
            <p className={styles.formSuccess} role="status">{t('reservations.success')}</p>
          )}
        </form>
      </div>
    </div>
  )
}
