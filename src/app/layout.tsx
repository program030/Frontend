import './globals.css'
import Link from 'next/link'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body>
        {/* Header */}
        <header className="bg-blue-600 text-white">
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <Link href="/products" className="text-xl font-bold">
              🛒 MyShop
            </Link>
            <Link
              href="/products/create"
              className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-50"
            >
              + เพิ่มสินค้า
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-6xl mx-auto p-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500 py-4">
          © 2026 MyShop — Built with Next.js + NestJS
        </footer>
      </body>
    </html>
  )
}
