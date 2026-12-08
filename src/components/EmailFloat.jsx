import { linkEmail } from '../data/content'
import { Icon } from './Icons'

// Botão flutuante de contato por e-mail (canto inferior direito)
export default function EmailFloat() {
  return (
    <a
      href={linkEmail()}
      aria-label="Enviar e-mail"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-xl shadow-black/40 transition hover:scale-110 hover:bg-primary-dark sm:bottom-8 sm:right-8"
    >
      <Icon name="mail" className="h-7 w-7" />
    </a>
  )
}
