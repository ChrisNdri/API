import './App.css'
import { UserList } from './UserList'

function App() {

  return (
    <main className="app-shell">
      <section className="hero">
        <h1>Liste des utilisateurs</h1>
        <p>Découvrez les utilisateurs de notre application avec leurs informations de contact et leur entreprise.</p>
      </section>

      <UserList />
    </main>
  )
}

export default App
