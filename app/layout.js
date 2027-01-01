import "./globals.css";
import Link from "next/link";

export const metadata = { title: "Pulse • กระดานแจ้งเตือน", description: "รับและส่งประกาศแบบเรียลไทม์" };

export default function Layout({ children }) {
  return (
    <html lang="th">
      <body>
        <header className="bg-white border-b border-slate-200">
          <nav className="flex items-center justify-between py-5">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl">
              <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
                <rect width="36" height="36" rx="11" fill="#5145dc"/>
                <path d="M5 19h7l4-11 5 20 3-9h7" stroke="white" strokeWidth="2.5" fill="none" strokeLinejoin="round"/>
              </svg>Pulse
            </Link>
            <Link href="/add" className="primary">＋ ส่งแจ้งเตือน</Link>
          </nav>
        </header>
        <main className="py-10 sm:py-16">{children}</main>
      </body>
    </html>
  );
}
