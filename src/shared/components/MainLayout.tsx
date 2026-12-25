import { Film, Ticket, Wallet, LogIn } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-indigo-600 text-white'
      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
  }`

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Navbar dùng chung */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-indigo-400">
            <Film className="h-5 w-5" />
            <span>Cinemoney</span>
          </Link>

          <nav className="flex items-center gap-2">
            <NavLink to="/" end className={navLinkClass}>
              <Film className="h-4 w-4" />
              <span>Phim chiếu rạp</span>
            </NavLink>
            <NavLink to="/wallet" className={navLinkClass}>
              <Wallet className="h-4 w-4" />
              <span>Ví tiền</span>
            </NavLink>
            <NavLink to="/my-tickets" className={navLinkClass}>
              <Ticket className="h-4 w-4" />
              <span>Vé đã đặt</span>
            </NavLink>
            <NavLink to="/login" className={navLinkClass}>
              <LogIn className="h-4 w-4" />
              <span>Đăng nhập</span>
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Nội dung từng Page sẽ được React Router đổ vào vị trí <Outlet /> */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}