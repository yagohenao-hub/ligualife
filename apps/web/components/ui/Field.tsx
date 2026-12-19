import React, { useId } from 'react'
import styles from './ui.module.css'

interface BaseFieldProps {
  label?: string
  error?: string | null
  success?: string | null
  hint?: string
}

export interface TextFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    BaseFieldProps {}

export function TextField({
  label,
  error,
  success,
  hint,
  id,
  className = '',
  ...rest
}: TextFieldProps) {
  const autoId = useId()
  const fieldId = id || autoId
  const helpId = `${fieldId}-help`
  const stateCls = error ? 'll-field--err' : success ? 'll-field--ok' : ''

  return (
    <div className={styles.fieldWrap}>
      {label && (
        <label htmlFor={fieldId} className="ll-label">
          {label}
        </label>
      )}
      <input
        id={fieldId}
        className={`ll-field ${stateCls} ${className}`.trim()}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error || success || hint ? helpId : undefined}
        {...rest}
      />
      {error && (
        <div id={helpId} className="ll-help ll-help--err" role="alert">
          {error}
        </div>
      )}
      {!error && success && (
        <div id={helpId} className="ll-help ll-help--ok">
          {success}
        </div>
      )}
      {!error && !success && hint && (
        <div id={helpId} className="ll-help">
          {hint}
        </div>
      )}
    </div>
  )
}

export interface SelectFieldProps
  extends React.SelectHTMLAttributes<HTMLSelectElement>,
    BaseFieldProps {}

export function SelectField({
  label,
  error,
  success,
  hint,
  id,
  className = '',
  children,
  ...rest
}: SelectFieldProps) {
  const autoId = useId()
  const fieldId = id || autoId
  const helpId = `${fieldId}-help`
  const stateCls = error ? 'll-field--err' : success ? 'll-field--ok' : ''

  return (
    <div className={styles.fieldWrap}>
      {label && (
        <label htmlFor={fieldId} className="ll-label">
          {label}
        </label>
      )}
      <select
        id={fieldId}
        className={`ll-field ${styles.selectField} ${stateCls} ${className}`.trim()}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error || success || hint ? helpId : undefined}
        {...rest}
      >
        {children}
      </select>
      {error && (
        <div id={helpId} className="ll-help ll-help--err" role="alert">
          {error}
        </div>
      )}
      {!error && success && (
        <div id={helpId} className="ll-help ll-help--ok">
          {success}
        </div>
      )}
      {!error && !success && hint && (
        <div id={helpId} className="ll-help">
          {hint}
        </div>
      )}
    </div>
  )
}

export interface TextareaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    BaseFieldProps {}

export function TextareaField({
  label,
  error,
  success,
  hint,
  id,
  className = '',
  ...rest
}: TextareaFieldProps) {
  const autoId = useId()
  const fieldId = id || autoId
  const helpId = `${fieldId}-help`
  const stateCls = error ? 'll-field--err' : success ? 'll-field--ok' : ''

  return (
    <div className={styles.fieldWrap}>
      {label && (
        <label htmlFor={fieldId} className="ll-label">
          {label}
        </label>
      )}
      <textarea
        id={fieldId}
        className={`ll-field ${stateCls} ${className}`.trim()}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error || success || hint ? helpId : undefined}
        {...rest}
      />
      {error && (
        <div id={helpId} className="ll-help ll-help--err" role="alert">
          {error}
        </div>
      )}
      {!error && success && (
        <div id={helpId} className="ll-help ll-help--ok">
          {success}
        </div>
      )}
      {!error && !success && hint && (
        <div id={helpId} className="ll-help">
          {hint}
        </div>
      )}
    </div>
  )
}
