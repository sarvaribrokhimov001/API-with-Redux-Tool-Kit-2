import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from './users/UsersSlice';

const App = () => {
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  console.log(users);

  useEffect(() => {
    dispatch(fetchUsers());
  } , [])
  
  if(users.Loading) {
    return <h1> Loading.... </h1>
  } else if(users.Error) {
    return <h2> {users.Error} </h2>
  }

  return (
    <div className='flex flex-col justify-center items-center min-h-[100vh] w-full bg-gray-900'>
      <h2 className='text-red-700 font-bold text-[45px] mb-3'> Users </h2>
      <div className='flex flex-wrap justify-center items-center h-screen w-[1500px] gap-[20px] bg-gray-800 rounded-[20px] py-[20px]'>
        {
          users.data.map(({id , name , phone , email , address , company}) => (
            <div className='bg-gray-600 w-[350px] rounded-[15px] py-[15px] px-[15px]' key={id}>
              <p className='text-center font-bold text-[20px]'> <span className='font-bold text-white'> UserNumber </span> {id} </p>
              <p className='font-medium'> <span className='font-bold text-white'> Name: </span> {name} </p>
              <p className='font-medium'> <span className='font-bold text-white'> PhoneNumber: </span> {phone} </p>
              <p className='font-medium'> <span className='font-bold text-white'> Email: </span> {email} </p>
              <p className='font-medium'> <span className='font-bold text-white'> City: </span> {address?.city} </p>
              <p className='font-medium'> <span className='font-bold text-white'> Street: </span> {address?.street} </p>
              <p className='font-medium'> <span className='font-bold text-white'> CompanyName: </span> {company?.name} </p>
            </div>
          ))
        }
      </div>
    </div>
  )
}
export default App