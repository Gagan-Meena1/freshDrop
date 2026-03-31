import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

export const metadata: Metadata = {
  title: 'FreshDrop — 24/7 Doorstep Laundry',
  description: 'Book laundry pickup in 60 seconds. Separate batch per customer, photo proof, delivered in 24 hours. Serving Udaipur.',
  keywords: 'laundry udaipur, doorstep laundry, dry clean udaipur, freshdrop',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
