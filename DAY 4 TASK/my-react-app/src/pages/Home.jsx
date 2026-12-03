import { ArrowRight, Check, Circle, ListTodo, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="home-page">
      <div className="welcome-banner">
        <div className="welcome-copy">
          <span className="eyebrow"><Sparkles size={14} /> YOUR SPACE TO GET THINGS DONE</span>
          <h1>A little progress<br />goes a long way.</h1>
          <p>Welcome to your workspace. Find your focus, take things one step at a time, and make today count.</p>
          <Link className="primary-button" to="/tasks">Explore your tasks <ArrowRight size={16} /></Link>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card">
            <div className="art-card-head"><span>Today's focus</span><span className="art-card-dots">···</span></div>
            <div className="art-task"><span className="art-check"><Check size={12} /></span><span>Start with what matters</span></div>
            <div className="art-task"><span className="art-empty"><Circle size={15} /></span><span>Make room for a break</span></div>
            <div className="art-progress"><span /></div>
            <div className="art-progress-label">A good rhythm, at your pace</div>
          </div>
          <span className="art-sparkle sparkle-a">✳</span>
          <span className="art-sparkle sparkle-b">✦</span>
        </div>
      </div>

      <div className="section-heading">
        <div><span className="eyebrow muted-eyebrow">GETTING STARTED</span><h2>Your workspace, your pace</h2></div>
        <Link className="text-link" to="/tasks">View all tasks <ArrowRight size={15} /></Link>
      </div>
      <div className="home-cards">
        <article className="home-card">
          <div className="home-card-icon lavender"><ListTodo size={19} /></div>
          <div className="card-overline">YOUR LIST</div>
          <h3>Everything in one place</h3>
          <p>See your tasks together and keep track of what still needs your attention.</p>
          <Link to="/tasks" className="card-link">Open tasks <ArrowRight size={14} /></Link>
        </article>
        <article className="home-card">
          <div className="home-card-icon mint"><Check size={19} /></div>
          <div className="card-overline">SMALL WINS</div>
          <h3>Progress over pressure</h3>
          <p>Every completed task is a step forward. Start wherever you are today.</p>
          <Link to="/tasks" className="card-link">See what's next <ArrowRight size={14} /></Link>
        </article>
        <article className="quote-card">
          <span className="quote-mark">“</span>
          <p>Small steps still move you forward.</p>
          <span className="quote-credit">A REMINDER FOR TODAY</span>
          <div className="quote-decoration" aria-hidden="true">✳</div>
        </article>
      </div>
      <footer className="page-footer"><span>Made for steady progress.</span><span>Take a breath. You've got this.</span></footer>
    </section>
  )
}

export default Home
