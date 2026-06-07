import { Helmet } from 'react-helmet-async'
import EssayChecker from '../components/essay/EssayChecker'

export default function CheckerPage() {
  return (
    <>
      <Helmet>
        <title>IELTS Essay Checker — Free Grammar & Band Score Tool | IELTSAce</title>
        <meta name="description" content="Check your IELTS essay for free. Get instant grammar corrections, band score estimates, vocabulary analysis, and detailed feedback for Task 1 and Task 2." />
        <meta name="keywords" content="IELTS essay checker, IELTS grammar checker, IELTS band score, free IELTS checker" />
      </Helmet>
      <div className="min-h-screen bg-gray-50 py-8">
        <EssayChecker />
      </div>
    </>
  )
}
