import { Suspense } from 'react'
import { RouterProvider } from 'react-router'
import { router } from '@/router'
import { PageLoadingFallback } from '@/components/shared/PageLoadingFallback'

function App() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <RouterProvider router={router} />
    </Suspense>
  )
}

export default App
