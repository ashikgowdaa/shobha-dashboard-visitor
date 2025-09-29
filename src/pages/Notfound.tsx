import { useNavigate } from 'react-router'

const Notfound = () => {
    const navigate = useNavigate();
    const handleBack = () =>{
        navigate("/")
    }
  return (
    <div>
        Notfound
    <button onClick={handleBack}>Back</button>

    </div>
  )
}

export default Notfound