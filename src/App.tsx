import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useThemeSync } from '@/hooks/useThemeSync'
import { RequireAuth } from '@/components/RequireAuth'
import { AppLayout } from '@/components/layout/AppLayout'
import { LoginPage } from '@/pages/LoginPage'
import { OrdersPage } from '@/pages/OrdersPage'
import { ApplyPage } from '@/pages/ApplyPage'
import { WidgetsPage } from '@/pages/WidgetsPage'
import { DebugPage } from '@/pages/DebugPage'
import { ReportPage } from '@/pages/ReportPage'
import { ReportDetailPage } from '@/pages/ReportDetailPage'
import { PixelPage } from '@/pages/PixelPage'
import { SurveyEmbedPage } from '@/pages/SurveyEmbedPage'

function App() {
  useThemeSync()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/embed/survey" element={<SurveyEmbedPage />} />
        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/orders" replace />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="apply" element={<ApplyPage />} />
          <Route path="widgets" element={<WidgetsPage />} />
          <Route path="debug" element={<DebugPage />} />
          <Route path="report" element={<ReportPage />} />
          <Route path="report/:id" element={<ReportDetailPage />} />
          <Route path="pixel" element={<PixelPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/orders" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
