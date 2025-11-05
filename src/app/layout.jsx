import { Inter, Lexend } from 'next/font/google'
import clsx from 'clsx'

import '@/styles/tailwind.css'

export const metadata = {
  title: {
    template: '%s - SheetsFlow',
    default: 'SheetsFlow | Simple Workforce Management for Modern Teams',
  },
  description:
    'SheetsFlow helps teams manage timesheets, expenses, approvals, and time off—all in one place. Streamline your workflow, save hours each week, and keep your business running smoothly.',
  keywords: [
    'timesheets software',
    'expense tracking app',
    'employee management',
    'approval workflows',
    'time off tracking',
    'workforce management',
    'business productivity tool',
  ],
  openGraph: {
    title: 'SheetsFlow | Simplify Timesheets, Expenses, and Approvals',
    description:
      'SheetsFlow makes employee management effortless with an all-in-one platform for timesheets, expense tracking, and approvals.',
    url: 'https://sheetsflow.com',
    siteName: 'SheetsFlow',
    images: [
      {
        url: 'https://sheetsflow.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SheetsFlow Dashboard',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SheetsFlow | Streamline Your Team’s Workflow',
    description:
      'Simplify timesheets, expenses, and approvals with SheetsFlow — the modern workforce management tool for growing teams.',
    images: ['https://sheetsflow.com/og-image.png'],
  },
}

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const lexend = Lexend({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-lexend',
})

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={clsx(
        'h-full scroll-smooth bg-white antialiased',
        inter.variable,
        lexend.variable,
      )}
    >
      <body className="flex h-full flex-col">{children}</body>
    </html>
  )
}
