import { Link } from "react-router-dom";
import { BsArrowLeft } from "react-icons/bs";

const BackBUtton = ({ destination = "/"}) => {
  return (
  <div className='flex'>
    <Link to={destination} className='flex items-center text-blue-500 hover:underline mb-4'>
      <BsArrowLeft className='mr-2' />
      Back
    </Link>

  </div>
     
  )
}
export default BackBUtton;