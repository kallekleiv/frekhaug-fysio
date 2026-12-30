// The leaping figure from the clinic's logo, redrawn as a vector so it stays sharp at any size.
export default function Figure({ className }: { className?: string }) {
  return (
    <svg viewBox="80 170 156 162" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M231 176C205 196 190 218 176 229C164 234 164 216 192 190C160 208 144 232 150 258C165 262 172 245 186 236C204 222 216 200 231 176Z" />
      <path d="M162 261C132 258 108 284 86 326C104 306 124 288 146 284C148 296 142 306 133 318C152 302 166 284 162 261Z" />
    </svg>
  )
}
