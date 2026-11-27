import { useEffect, useState } from 'react'
import Feed from '../components/Feed'
import { api } from '../api/api'
import { useUserStore } from '../store/useUserStore'

const MyMessages = () => {
    const [MyMessages, setMyMessages] = useState([])
    const session = useUserStore(state => state.session)
    useEffect(() => {
    try {
        const res =  api.getMessages()
        const myMessages = res.data.filter(msg =>msg.userId === session.user.id)
        setMyMessages(myMessages)
    } catch (error) {
        console.error()
    }
}, [])
return (
    <Feed
    title='Мои сообщения'
    messages={MyMessages}
    />
)
    
}

export default MyMessages
