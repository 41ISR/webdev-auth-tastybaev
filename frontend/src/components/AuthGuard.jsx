import { useUserStore } from "../store/useUserStore"

export const AuthGuard = ({children})=>{
    const session = useUserStore(state => state.session)

    useEffect(() => {
        if (!session?.token ) navigate('/signin')
    }, [])
    
    if (!session?.token) return <></>

    return children
}