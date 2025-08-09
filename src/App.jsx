import React, { useState } from 'react'
import ReactPlayer from 'react-player'

const coursesSeed = [
  { id: 1, title: 'React Basics', video: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4' },
  { id: 2, title: 'JavaScript Mastery', video: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4' },
  { id: 3, title: 'CSS Animations', video: 'https://samplelib.com/lib/preview/mp4/sample-5s.mp4' }
]

export default function App() {
  const [current, setCurrent] = useState(null)

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-indigo-600 to-teal-400 text-white p-4 shadow">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Learning Platform</h1>
          <nav className="space-x-4">
            <a href="#courses" className="hover:underline">Courses</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto flex-1 p-6">
        {!current && (
          <>
            <section id="courses" className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Available Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {coursesSeed.map(c => (
                  <article key={c.id} className="bg-white rounded shadow p-4">
                    <h3 className="font-bold">{c.title}</h3>
                    <p className="text-sm text-gray-600 mt-2">Short friendly description for students.</p>
                    <div className="mt-4 flex gap-2">
                      <button onClick={() => setCurrent(c)} className="px-3 py-2 bg-indigo-600 text-white rounded">Start Lesson</button>
                      <button className="px-3 py-2 border rounded" onClick={() => alert('Added to your learning list (demo)')}>Save</button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="about" className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">About</h2>
              <p className="text-gray-700">Student-friendly platform demo built with React, Vite and Tailwind.</p>
            </section>

            <section id="contact">
              <h2 className="text-2xl font-semibold mb-4">Contact</h2>
              <form onSubmit={(e)=>{e.preventDefault(); alert('Thanks! (demo)')}} className="max-w-xl">
                <input className="w-full p-3 border rounded mb-3" placeholder="Your name" required />
                <input className="w-full p-3 border rounded mb-3" placeholder="Email" type="email" required />
                <textarea className="w-full p-3 border rounded mb-3" rows="4" placeholder="Message"></textarea>
                <button className="px-4 py-2 bg-teal-500 text-white rounded">Send</button>
              </form>
            </section>
          </>
        )}

        {current && (
          <section className="lesson">
            <button onClick={()=>setCurrent(null)} className="mb-4 text-sm text-blue-600 hover:underline">&larr; Back to courses</button>
            <h2 className="text-xl font-semibold mb-2">{current.title}</h2>
            <div className="player-wrapper mb-4">
              <ReactPlayer url={current.video} controls width="100%" height="480px" className="rounded" />
            </div>
            <div className="notes bg-white p-4 rounded shadow">
              <h3 className="font-bold mb-2">Lesson Notes</h3>
              <p className="text-gray-700">These are demo notes for the lesson. Add timestamps, resources, and exercises here.</p>
            </div>
          </section>
        )}
      </main>

      <footer className="bg-gray-100 text-gray-700 p-4 text-center">
        © 2025 Learning Platform — Demo
      </footer>
    </div>
  )
}
