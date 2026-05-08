import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MalakiTrack · Tableau de bord',
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
