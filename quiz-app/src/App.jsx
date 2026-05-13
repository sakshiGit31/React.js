import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Suspense, lazy } from "react"
import QuizProvider from "./context/QuizContext"
import Home from "./pages/Home"
import Quiz from "./pages/Quiz"
import LeaderBoard from "./pages/LeaderBoard"

const Result = lazy(() => import("./pages/Result"))
// Result m lazy method ko use kiye hain or iske andar jakr arrow fn ke andar import kiye result page ko, jb pura page load hoga toh result wala first time load nahi hoga, wo sirf tbhi load hoga jb hm uski requirement krege, jb uski hmme need hogi.

function App() {
  

  return (
    <>
      <QuizProvider>
      <BrowserRouter>
       <Suspense fallback={<h2 className="text-center mt-5">Loading...</h2>} >
       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/quiz" element={<Quiz/>} />
        <Route path="/result" element={<Result/>} />
        <Route path="/leaderboard" element={<LeaderBoard/>} />
       </Routes>
       </Suspense>
      </BrowserRouter>
      </QuizProvider>
    </>
  )
}

export default App
