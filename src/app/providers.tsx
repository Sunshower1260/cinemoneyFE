import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Suspense, useState } from 'react'
import type { ReactNode } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { Toaster } from 'sonner'

function MainErrorFallback() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-slate-100">
      <h2 className="text-xl font-semibold">Đã có lỗi xảy ra</h2>
      <button
        type="button"
        onClick={() => window.location.assign(window.location.origin)}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium hover:bg-indigo-500"
      >
        Tải lại trang
      </button>
    </div>
  )
}

function FullscreenSpinner() {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-slate-950 text-slate-300">
      Đang tải...
    </div>
  )
}

type AppProviderProps = {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 1000 * 120,  //2mins cach
          },
        },
      }),
  )

  return (
    <Suspense fallback={<FullscreenSpinner />}>
      <ErrorBoundary FallbackComponent={MainErrorFallback}>
        <QueryClientProvider client={queryClient}>
          {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
          <Toaster richColors position="top-right" />
          {children}
        </QueryClientProvider>
      </ErrorBoundary>
    </Suspense>
  )
}