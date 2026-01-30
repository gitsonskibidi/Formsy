import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Formatki - Porównanie Technologii UI',
  description: 'Aplikacja prezentująca formularz w Bootstrap, Tailwind i Material UI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}
