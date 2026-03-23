import Nav from './Nav'
import Overview from './sections/Overview'
import Status from './sections/Status'
import Resume from './sections/Resume'
import Blog from './sections/Blog'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-ink">
      <Nav />
      <main className="lg:ml-52">
        <Overview />
        <Status />
        <Resume />
        <Blog />
      </main>
    </div>
  )
}
