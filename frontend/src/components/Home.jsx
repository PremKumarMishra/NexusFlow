import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Modal from './Modal'

const Home = () => {
    const initialFormData = {email:'',password:'',username:'',repeat_password:''}
    const [tabIdx,setTabIdx] = useState(0);
    const [formData,setFormData] = useState(initialFormData)

    // Modal Dialouge
    const [modal, setModal] = useState({
        isOpen: false,
        type: 'info',
        title: '',
        message: '',
    });

    const showError = (message, title = 'Error') => {
        setModal({ isOpen: true, type: 'error', title, message });
    };

    const showInfo = (message, title = 'Info') => {
        setModal({ isOpen: true, type: 'info', title, message });
    };

    const closeModal = () => {
        setModal((prev) => ({ ...prev, isOpen: false }));
    };
    
    const onFormSubmit = async (e) =>
    {
        e.preventDefault();
        if (tabIdx === 0)
        {
            const {email,password} = formData;
            await axios.post("http://localhost:5000/profile/auth/login",{email,password})
        }
        else
        {
            const {email,password,username} = formData;
            await axios.post("http://localhost:5000/profile/auth/register",{email,password,username})
        }
    }

    const changePropValue = (e) =>
    {
        setFormData((prev) => ({...prev,[e.target.name] : e.target.value}));
        console.log(formData);
        
        
    }

  return (
    <div className='flex flex-row w-full h-full'>
        <Modal isOpen={modal.isOpen}
            type={modal.type}
            title={modal.title}
            message={modal.message}
            onClose={closeModal}/>
      <div>
      </div>
      <div className='flex flex-col p-2'>
        <div className='flex flex-col w-[272px] rounded-2xl border-2 border-gray-200 shadow-modal shadow-gray-800 px-4 py-3'>
            <div className='flex gap-2 justify-center items-center p-3 mb-5 bg-blue-50 rounded-lg'>
                <button className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all uppercase cursor-pointer
                ${tabIdx === 0
                    ? 'bg-white text-blue-900 shadow-sm'
                    : 'text-blue-600 hover:text-blue-900'}`
                } onClick={() => {setFormData(initialFormData);setTabIdx(0)}}>login</button>
                <button className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all uppercase cursor-pointer
                ${tabIdx === 1
                    ? 'bg-white text-blue-900 shadow-sm'
                    : 'text-blue-600 hover:text-blue-900'}`
                } onClick={() => {setFormData(initialFormData);setTabIdx(1)}}>register</button>
            </div>
            <form onSubmit={onFormSubmit} method="post">
            {
                (tabIdx == 0 ? 
                <div className='flex flex-col gap-3'>
                    <div className='flex flex-col gap-1'>
                        <h3 className='uppercase text-sm font-medium text-blue-900'>email</h3>
                        <input className='bg-white text-sm text-blue-900 border-blue-200 border-2 rounded-md px-3 py-2 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500' name="email" type="email" placeholder='ENTER YOUR EMAIL' value={formData.email} onChange={changePropValue}/>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h3 className='uppercase text-sm font-medium text-blue-900'>password</h3>
                        <input className='bg-white  border-blue-200 border-2 rounded-md px-3 py-2 text-blue-900 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500' name="password" type="password" placeholder='ENTER YOUR PASSWORD' value={formData.password} onChange={changePropValue}/>
                    </div>
                    <button className='bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-500 shadow-elevated shadow-gray-600 transition-all' type="submit">Login</button>
                </div> : 
                <div className='flex flex-col gap-3'>
                    <div className='flex flex-col gap-1'>
                        <h3 className='uppercase text-sm font-medium text-blue-900'>email</h3>
                        <input className='bg-white  border-blue-200 border-2 rounded-md px-3 py-2 text-blue-900 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500' name="email" type="email" placeholder='ENTER YOUR EMAIL' value={formData.email} onChange={changePropValue}/>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h3 className='uppercase text-sm font-medium text-blue-900'>name</h3>
                        <input className='bg-white  border-blue-200 border-2 rounded-md px-3 py-2 text-blue-900 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500' name="username" type="text" placeholder='ENTER YOUR NAME' value={formData.username} onChange={changePropValue}/>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h3 className='uppercase text-sm font-medium text-blue-900'>password</h3>
                        <input className='bg-white  border-blue-200 border-2 rounded-md px-3 py-2 text-blue-900 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500' name="password" type="password" placeholder='ENTER YOUR PASSWORD' value={formData.password} onChange={changePropValue}/>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <h3 className='uppercase text-sm font-medium text-blue-900'>repeat password</h3>
                        <input className='bg-white  border-blue-200 border-2 rounded-md px-3 py-2 text-blue-900 placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500' name="repeat_password" type="password" placeholder='REPEAT YOUR PASSWORD' value={formData.repeat_password} onChange={changePropValue}/>
                    </div>
                    <button className='bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-500 shadow-elevated shadow-gray-600 transition-all' type="submit">Register</button>
                </div>)
            }
            </form>
        </div>
      </div>
    </div>
  )
}

export default Home
