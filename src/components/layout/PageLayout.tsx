import { Outlet, useLocation } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { SmoothScroll } from "@/components/effects/SmoothScroll"
import { CustomCursor } from "@/components/effects/CustomCursor"
import { ScrollProgress } from "@/components/effects/ScrollProgress"
import { PageTransition } from "@/components/effects/PageTransition"
import { lazy, Suspense, useEffect } from "react"
import { WhatsAppCard } from "@/components/effects/WhatsAppCard"
import { CookieNotice } from "@/components/CookieNotice"

// Chargé à part : le SDK du chatbot pèse lourd et n'est pas utile au premier affichage
const ChatWidget = lazy(() =>
  import("@/components/ChatWidget").then((m) => ({ default: m.ChatWidget }))
)

export function PageLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <SmoothScroll>
        <CustomCursor />
        <ScrollProgress />
        <Header />
        <main className="min-h-screen">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
      </SmoothScroll>
      <WhatsAppCard />
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
      <CookieNotice />
    </>
  )
}
