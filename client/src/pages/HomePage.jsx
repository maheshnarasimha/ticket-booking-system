import StatusCard from '../components/StatusCard'

function HomePage() {
  return (
    <main className="container">
      <h1>Ticket Booking System</h1>
      <p>Initial frontend foundation is ready for incremental feature development.</p>
      <StatusCard label="Frontend" value="React + Vite" />
    </main>
  )
}

export default HomePage
