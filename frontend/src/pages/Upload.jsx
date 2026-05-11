import { useState } from "react"

function Upload() {
  const [resumeText, setResumeText] = useState("")
  const [jobDescription, setJobDescription] = useState("")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 text-white px-4 py-12">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold mb-2">Prepare Your Interview</h2>
        <p className="text-blue-300">Paste your resume and the job description below</p>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto flex flex-col gap-6">

        {/* Resume Input */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <label className="block text-blue-300 font-semibold mb-2">
            📄 Your Resume
          </label>
          <textarea
            rows={8}
            placeholder="Paste your resume text here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full bg-transparent text-white placeholder-blue-400/50 outline-none resize-none text-sm"
          />
        </div>

        {/* Job Description Input */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <label className="block text-blue-300 font-semibold mb-2">
            💼 Job Description
          </label>
          <textarea
            rows={8}
            placeholder="Paste the job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="w-full bg-transparent text-white placeholder-blue-400/50 outline-none resize-none text-sm"
          />
        </div>

        {/* Generate Button */}
        <button
          className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-3 rounded-full text-lg transition-all duration-200 shadow-lg hover:scale-105 w-full"
        >
          Generate Interview Questions 🚀
        </button>

      </div>
    </div>
  )
}

export default Upload