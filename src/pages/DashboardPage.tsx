import { Helmet } from 'react-helmet-async'
import Dashboard from '../components/dashboard/Dashboard'

export default function DashboardPage() {
  return (
    <>
      <Helmet>
        <title>My Dashboard — IELTS Writing Progress | IELTSAce</title>
        <meta name="description" content="Track your IELTS writing progress, view essay history, and monitor your band score improvements over time." />
      </Helmet>
      <div className="min-h-screen bg-gray-50 py-8">
        <Dashboard />
      </div>
    </>
  )
}
