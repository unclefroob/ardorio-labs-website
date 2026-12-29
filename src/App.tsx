import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import SiteLayout from './site/SiteLayout'
import ScrollManager from './site/ScrollManager'
import Home from './site/pages/Home'
import Rosterio from './site/pages/Rosterio'
import PathIQ from './site/pages/PathIQ'
import AdvantaHR from './site/pages/AdvantaHR'
import CustomCRM from './site/pages/CustomCRM'
import AITraining from './site/pages/AITraining'
import AppIdea from './site/pages/AppIdea'
import PeopleAtWork from './site/pages/PeopleAtWork'
import CustomVsOffTheShelf from './site/pages/CustomVsOffTheShelf'
import StaffApps from './site/pages/StaffApps'
import SpreadsheetToApp from './site/pages/SpreadsheetToApp'
import AIAutomation from './site/pages/AIAutomation'
import ClientPortals from './site/pages/ClientPortals'
import SoftwareCost from './site/pages/SoftwareCost'
import ChooseCompany from './site/pages/ChooseCompany'
import Hazards from './site/pages/Hazards'
import RiskRegister from './site/pages/RiskRegister'
import VicRegulations from './site/pages/VicRegulations'
import PulseQuestions from './site/pages/PulseQuestions'
import Guides from './site/pages/Guides'
import NotFound from './site/pages/NotFound'
import { pageMeta } from './site/pageMeta'
import ArdorioAI from './pages/ArdorioAI'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Work from './pages/Work'
import Contact from './pages/Contact'
import PathIQCaseStudy from './pages/work/PathIQ'
import RosterioCaseStudy from './pages/work/Rosterio'
import Newsroom from './pages/Newsroom'
import NewsroomArticle from './pages/NewsroomArticle'
import ClientDashboard from './pages/ClientDashboard'
import { salesInvoicePath } from './lib/invoiceRedirect'
import PublicInvoice from './pages/PublicInvoice'
import ProtectedRoute from './components/admin/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { ClientAuthProvider } from './context/ClientAuthContext'
import ClientLogin from './pages/ClientLogin'
import ClientPortal from './pages/ClientPortal'

// Signed-in areas load on demand so public visitors never download them.
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const AdminIndex = lazy(() => import('./pages/admin/AdminIndex'))
const AdminClient = lazy(() => import('./pages/admin/AdminClient'))
const AdminClientNew = lazy(() => import('./pages/admin/AdminClientNew'))
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'))
const AdminStaff = lazy(() => import('./pages/admin/AdminStaff'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))
const AdminClients = lazy(() => import('./pages/admin/AdminClients'))
const AdminNewsroom = lazy(() => import('./pages/admin/AdminNewsroom'))
const AdminNewsroomEdit = lazy(() => import('./pages/admin/AdminNewsroomEdit'))
const AcceptInvite = lazy(() => import('./pages/admin/AcceptInvite'))
const AdminAssistantOverview = lazy(() => import('./pages/admin/assistant/Overview'))
const AdminAssistantWiki = lazy(() => import('./pages/admin/assistant/Wiki'))
const AdminAssistantOnboarding = lazy(() => import('./pages/admin/assistant/Onboarding'))
const AdminAssistantContent = lazy(() => import('./pages/admin/assistant/Content'))
const AdminAssistantUsage = lazy(() => import('./pages/admin/assistant/Usage'))
const SalesApp = lazy(() => import('./sales'))

// index.html ships build-time SEO defaults so non-JS crawlers (social scrapers,
// which never run our JavaScript) still get a valid title, description and share
// preview. Once React + react-helmet-async (in React 19's native metadata mode)
// hoist the per-route tags, both sets live in <head> and duplicate each other.
// We snapshot the build-time defaults at import time — before React mounts, so
// the snapshot contains only the static index.html nodes and never a
// React-managed one — then drop each default once a per-route replacement of the
// same kind exists. JS-rendering search crawlers then index one correct set.
const MANAGED_HEAD_SELECTORS = [
  'title',
  'link[rel="canonical"]',
  'meta[name="description"]',
  'meta[name="twitter:card"]',
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
  'meta[name="twitter:image"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'meta[property="og:image"]',
  'meta[property="og:type"]',
  'meta[property="og:site_name"]',
  'meta[property="og:locale"]',
]

const DEFAULT_SEO_NODES: Element[] =
  typeof document !== 'undefined'
    ? Array.from(document.head.querySelectorAll(MANAGED_HEAD_SELECTORS.join(',')))
    : []

function identitySelector(node: Element): string {
  if (node.tagName === 'TITLE') return 'title'
  if (node.tagName === 'LINK') return 'link[rel="canonical"]'
  const name = node.getAttribute('name')
  if (name) return `meta[name="${name}"]`
  return `meta[property="${node.getAttribute('property')}"]`
}

function SeoHeadCleanup() {
  const { pathname } = useLocation()
  useEffect(() => {
    for (const node of DEFAULT_SEO_NODES) {
      if (!node.isConnected) continue
      // Only drop a build-time default once Helmet has hoisted a replacement of
      // the same kind (>1 match). On routes with no <SEO> (e.g. admin), the
      // default has no replacement and is left in place.
      if (document.head.querySelectorAll(identitySelector(node)).length > 1) {
        node.remove()
      }
    }
  }, [pathname])
  return null
}

function LegacySalesRedirect() {
  const { pathname, search, hash } = useLocation()
  return <Navigate to={pathname.replace(/^\/admin\/sales/, '/sales') + search + hash} replace />
}

function LegacyInvoiceRedirect() {
  const { pathname, search, hash } = useLocation()
  return <Navigate to={salesInvoicePath(pathname, search, hash)} replace />
}

// First part of every public address. Client dashboards share the /:slug pattern,
// so anything one part long that isn't listed here is a client's.
const PUBLIC_SECTIONS = new Set([
  ...Object.values(pageMeta).map((p) => p.path.split('/')[1]),
  'ardorio-ai',
  'services',
  'work',
  'contact',
  'newsroom',
])

const section = (pathname: string) => pathname.split('/')[1] ?? ''

function isClientDashboard(pathname: string) {
  return !PUBLIC_SECTIONS.has(section(pathname)) && pathname.replace(/\/$/, '').split('/').length === 2
}

/** Every route, without a router, so the build can render pages to HTML. */
export function AppRoutes() {
  const { pathname } = useLocation()
  return (
    <HelmetProvider>
    <AuthProvider>
    <ClientAuthProvider>
      <SeoHeadCleanup />
      <ScrollManager />
      {/* Client dashboards, invoices and sign-in pages stay out of search results. */}
      {!PUBLIC_SECTIONS.has(section(pathname)) && (
        <Helmet>
          <meta name="robots" content="noindex" />
        </Helmet>
      )}
      <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        {/* Admin routes — no Navbar/Footer */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/accept-invite" element={<AcceptInvite />} />
        <Route path="/admin" element={<ProtectedRoute><AdminIndex /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/staff" element={<ProtectedRoute><AdminStaff /></ProtectedRoute>} />
        <Route path="/admin/newsroom" element={<ProtectedRoute><AdminNewsroom /></ProtectedRoute>} />
        <Route path="/admin/newsroom/new" element={<ProtectedRoute><AdminNewsroomEdit /></ProtectedRoute>} />
        <Route path="/admin/newsroom/:slug" element={<ProtectedRoute><AdminNewsroomEdit /></ProtectedRoute>} />
        <Route path="/admin/assistant" element={<ProtectedRoute><AdminAssistantOverview /></ProtectedRoute>} />
        <Route path="/admin/assistant/wiki" element={<ProtectedRoute><AdminAssistantWiki /></ProtectedRoute>} />
        <Route path="/admin/assistant/onboarding" element={<ProtectedRoute><AdminAssistantOnboarding /></ProtectedRoute>} />
        <Route path="/admin/assistant/content" element={<ProtectedRoute><AdminAssistantContent /></ProtectedRoute>} />
        <Route path="/admin/assistant/usage" element={<ProtectedRoute><AdminAssistantUsage /></ProtectedRoute>} />
        {/* Declared above /admin/:slug for clarity. React Router v6 ranks the
            static "invoices" segment above the dynamic :slug regardless of
            order, the same way /admin/new already does. */}
        <Route path="/admin/settings" element={<ProtectedRoute><AdminSettings /></ProtectedRoute>} />
        <Route path="/admin/clients" element={<ProtectedRoute><AdminClients /></ProtectedRoute>} />
        {/* Invoicing now lives in SalesOS. The old addresses redirect so bookmarks keep working. */}
        <Route path="/admin/invoices" element={<LegacyInvoiceRedirect />} />
        <Route path="/admin/invoices/new" element={<LegacyInvoiceRedirect />} />
        <Route path="/admin/invoices/:id" element={<LegacyInvoiceRedirect />} />
        <Route path="/admin/new" element={<ProtectedRoute><AdminClientNew /></ProtectedRoute>} />
        {/* Old entry point, kept so bookmarks and shared links keep working. */}
        <Route path="/admin/sales/*" element={<LegacySalesRedirect />} />
        {/* Above the public /:slug catch-all so "sales" is never read as a client slug. */}
        <Route
          path="/sales/*"
          element={
            <ProtectedRoute>
              <Suspense fallback={<div className="min-h-screen grid place-items-center font-mono text-xs text-stone-400">Loading SalesOS</div>}>
                <SalesApp />
              </Suspense>
            </ProtectedRoute>
          }
        />
        <Route path="/admin/:slug" element={<ProtectedRoute><AdminClient /></ProtectedRoute>} />

        {/* Hosted invoice — unauthenticated, token-gated, and deliberately
            outside both the admin tree and the marketing Navbar/Footer shell.
            Two segments, so it never collides with the /:slug catch-all. */}
        <Route path="/invoice/:token" element={<PublicInvoice />} />

        {/* Client portal — no Navbar/Footer */}
        <Route path="/login" element={<ClientLogin />} />
        <Route path="/portal" element={<ClientPortal />} />

        {/* Public routes */}
        <Route path="/*" element={
          <SiteLayout light={isClientDashboard(pathname)}>
              <Routes>
                <Route path={pageMeta.Home.path} element={<Home />} />
                <Route path={pageMeta.CustomCRM.path} element={<CustomCRM />} />
                <Route path={pageMeta.Rosterio.path} element={<Rosterio />} />
                <Route path={pageMeta.PathIQ.path} element={<PathIQ />} />
                <Route path={pageMeta.AdvantaHR.path} element={<AdvantaHR />} />
                <Route path={pageMeta.PeopleAtWork.path} element={<PeopleAtWork />} />
                <Route path={pageMeta.CustomVsOffTheShelf.path} element={<CustomVsOffTheShelf />} />
                <Route path={pageMeta.AITraining.path} element={<AITraining />} />
                <Route path={pageMeta.AppIdea.path} element={<AppIdea />} />
                <Route path={pageMeta.StaffApps.path} element={<StaffApps />} />
                <Route path={pageMeta.SpreadsheetToApp.path} element={<SpreadsheetToApp />} />
                <Route path={pageMeta.AIAutomation.path} element={<AIAutomation />} />
                <Route path={pageMeta.ClientPortals.path} element={<ClientPortals />} />
                <Route path={pageMeta.SoftwareCost.path} element={<SoftwareCost />} />
                <Route path={pageMeta.ChooseCompany.path} element={<ChooseCompany />} />
                <Route path={pageMeta.Hazards.path} element={<Hazards />} />
                <Route path={pageMeta.RiskRegister.path} element={<RiskRegister />} />
                <Route path={pageMeta.VicRegulations.path} element={<VicRegulations />} />
                <Route path={pageMeta.PulseQuestions.path} element={<PulseQuestions />} />
                <Route path={pageMeta.Guides.path} element={<Guides />} />
                <Route path="/ardorio-ai" element={<ArdorioAI />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServiceDetail />} />
                <Route path="/work" element={<Work />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/work/pathiq" element={<PathIQCaseStudy />} />
                <Route path="/work/rosterio" element={<RosterioCaseStudy />} />
                <Route path="/newsroom" element={<Newsroom />} />
                <Route path="/newsroom/:slug" element={<NewsroomArticle />} />
                <Route path="/:slug" element={<ClientDashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
          </SiteLayout>
        } />
      </Routes>
      </Suspense>
    </ClientAuthProvider>
    </AuthProvider>
    </HelmetProvider>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
