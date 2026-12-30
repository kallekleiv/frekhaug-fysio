import { AlertCircleIcon } from './Icons'

type AlertProps = {
  title: string
  message: string
}

export default function Alert({ title, message }: AlertProps) {
  return (
    <div className="alert" role="note">
      <div className="alert-icon">
        <AlertCircleIcon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-semibold text-amber-950 text-base">{title}</p>
        <p className="text-amber-900 text-base mt-1">{message}</p>
      </div>
    </div>
  )
}
