import { useEffect, useState } from 'react'
import axios from 'axios'

export const UserList = () => {
    const [listOfUser, setListOfUser] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users')
                setListOfUser(response.data)
            } catch {
                setError('Impossible de charger les utilisateurs.')
            } finally {
                setLoading(false)
            }
        }

        fetchUsers()
    }, [])

    if (loading) {
        return <p>Chargement...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <section className="users-section">
            <div className="users-grid">
                {listOfUser.map((user) => (
                    <article className="user-card" key={user.id}>
                        <div className="user-avatar">
                            {user.name
                                .split(' ')
                                .map((part) => part[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase()}
                        </div>
                        <div>
                            <h3>{user.name}</h3>
                            <p>{user.email}</p>
                            <span>{user.company?.name}</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}
