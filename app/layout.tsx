import './globals.css'
import type { Metadata } from 'next'
import { RoleProvider } from './context/RoleContext'

export const metadata: Metadata = {
    title: 'Dashboard App',
    description: 'Role-based dashboard app'
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <RoleProvider>
                    {children}
                </RoleProvider>
            </body>
        </html>
    )
}