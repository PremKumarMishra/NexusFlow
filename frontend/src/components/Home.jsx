import React from 'react'
import { useState } from 'react'

const Home = () => {
    const [tabIdx,setTabIdx] = useState(0);
    const onFormSubmit = (e) =>
    {
        e.preventDefault();

    }

  return (
    <div className='flex flex-row w-full h-full bg-red-400'>
      <div>

      </div>
      <div className='flex flex-col p-2'>
        <div className='flex flex-col'>
            <div className='flex'>
                <button className='uppercase' onClick={() => setTabIdx(0)}>login</button>
                <button className='uppercase' onClick={() => setTabIdx(1)}>register</button>
            </div>
            <form onSubmit={onFormSubmit} method="post">
            {
                (tabIdx == 0 ? 
                <div className='flex flex-col'>
                    <h3 className='uppercase'>email</h3>
                    <input name="email" type="email"/>
                    <h3 className='uppercase'>password</h3>
                    <input name="password" type="password"/>
                    <button type="submit">Login</button>
                </div> : 
                <div className='flex flex-col'>
                    <h3 className='uppercase'>email</h3>
                    <input name="email" type="email"/>
                    <h3 className='uppercase'>name</h3>
                    <input name="username" type="text"/>
                    <h3 className='uppercase'>password</h3>
                    <input name="password" type="password"/>
                    <h3 className='uppercase'>repeat password</h3>
                    <input name="repeat_password" type="password"/>
                    <button type="submit">Register</button>
                </div>)
            }
            </form>
        </div>
      </div>
    </div>
  )
}

export default Home
