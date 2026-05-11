function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 flex flex-col items-center justify-center text-white px-4">
      
      {/* Badge */}
      <div className="bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1 text-sm text-blue-300 mb-6">
        AI Powered Interview Prep
      </div>

      {/* Heading */}
      <h1 className="text-5xl font-bold text-center mb-4 leading-tight">
        Ace Your Next <br />
        <span className="text-blue-400">Tech Interview</span>
      </h1>

      {/* Subheading */}
      <p className="text-blue-200 text-center text-lg mb-10 max-w-md">
        Upload your resume and job description. Get personalized interview questions and AI feedback instantly.
      </p>

      {/* Button */}
      <button
        onClick={() => window.location.href = '/upload'}
        className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-3 rounded-full text-lg transition-all duration-200 shadow-lg hover:shadow-blue-500/40 hover:scale-105"
      >
        Start Interview Prep →
      </button>

      {/* Features Row */}
      <div className="flex gap-8 mt-16 text-center">
        <div className="flex flex-col items-center gap-2">
          <div className="text-2xl">📄</div>
          <div className="text-sm text-blue-300">Resume Analysis</div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="text-2xl">🤖</div>
          <div className="text-sm text-blue-300">AI Questions</div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="text-2xl">📊</div>
          <div className="text-sm text-blue-300">Instant Feedback</div>
        </div>
      </div>

    </div>
  )
}

export default Home