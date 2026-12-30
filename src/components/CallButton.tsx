import { clinic } from '../content/clinic'
import { PhoneIcon } from './Icons'

type CallButtonProps = { className?: string; label?: string }

export default function CallButton({ className = '', label }: CallButtonProps) {
  return (
    <a href={clinic.phoneHref} className={`btn-call ${className}`.trim()}>
      <PhoneIcon className="w-5 h-5" />
      {label ?? `Ring ${clinic.phone}`}
    </a>
  )
}
