import { useState } from "react"
import { Link } from "react-router-dom"
import { Cookie } from "lucide-react"

const STORAGE_KEY = "jp_cookie_notice"

/**
 * Bandeau d'information. Le site n'utilise que des traceurs exemptés de consentement
 * (session, préférences) et une mesure d'audience sans cookie : aucun choix à recueillir,
 * seulement une information à donner.
 */
export function CookieNotice() {
  const [visible, setVisible] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "seen"
    } catch {
      return false
    }
  })

  if (!visible) return null

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "seen")
    } catch {
      /* stockage indisponible : on masque quand même */
    }
    setVisible(false)
  }

  return (
    <div
      role="region"
      aria-label="Information sur les cookies"
      className="fixed bottom-4 left-4 right-24 z-[70] rounded-2xl border border-border bg-card p-4 text-sm text-foreground shadow-xl sm:right-auto sm:max-w-sm"
    >
      <div className="flex gap-3">
        <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
        <p className="leading-relaxed text-muted-foreground">
          Ce site n'utilise aucun cookie publicitaire. La mesure d'audience est anonyme et sans
          cookie.{" "}
          <Link to="/politique-de-confidentialite" className="font-medium text-royal-dark underline underline-offset-2">
            En savoir plus
          </Link>
        </p>
      </div>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={dismiss}
          className="rounded-full bg-royal-dark px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-royal"
        >
          J'ai compris
        </button>
      </div>
    </div>
  )
}
