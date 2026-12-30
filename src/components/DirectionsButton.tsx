import { clinic } from '../content/clinic'
import { DoorIcon } from './Icons'

type DirectionsButtonProps = { className?: string }

export default function DirectionsButton({ className = '' }: DirectionsButtonProps) {
  return (
    <a
      href={clinic.directionsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-outline ${className}`.trim()}
    >
      <DoorIcon className="w-5 h-5" />
      Vis vei
    </a>
  )
}
