import './globals.css'

export const metadata = {
  title: 'Tee Custom Works | Bespoke Kitchens, Wardrobes & Interiors',
  description: 'Custom kitchens, fitted wardrobes, TV units and bespoke interior cabinetry. Thoughtful design and custom solutions made around your home.',
  icons: {
    icon: '/tee-logo.png',
  },
  openGraph: {
    title: 'Tee Custom Works | Bespoke Interiors',
    description: 'Custom kitchens, fitted wardrobes and thoughtful built-in pieces — made to fit your home and the way you live.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
