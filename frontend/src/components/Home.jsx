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
                <div className='flex flex-col justify-between gap-3'>
                    <div className='flex flex-col'>
                        <h3 className='uppercase'>email</h3>
                        <input className='bg-blue-50  border-blue-950 border-2 rounded-md px-2' name="email" type="email" placeholder='ENTER YOUR EMAIL' value={formData.email} onChange={changePropValue}/>
                    </div>
                    <div className='flex flex-col'>
                        <h3 className='uppercase'>password</h3>
                        <input className='bg-blue-50  border-blue-950 border-2 rounded-md px-2' name="password" type="password" placeholder='ENTER YOUR PASSWORD' value={formData.password} onChange={changePropValue}/>
                    </div>
                    <button className='bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-500 shadow-elevated shadow-gray-600 transition-all focus:ring-2 focus:ring-blue-500 focus:outline-none' type="submit">Login</button>
                </div> : 
                <div className='flex flex-col'>
                    <h3 className='uppercase'>email</h3>
                    <input name="email" type="email" value={formData.email} onChange={changePropValue}/>
                    <h3 className='uppercase'>name</h3>
                    <input name="username" type="text" value={formData.username} onChange={changePropValue}/>
                    <h3 className='uppercase'>password</h3>
                    <input name="password" type="password" value={formData.password} onChange={changePropValue}/>
                    <h3 className='uppercase'>repeat password</h3>
                    <input name="repeat_password" type="password" value={formData.repeat_password} onChange={changePropValue}/>
                    <button className='bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-500 hover:text-blue-200 shadow-elevated shadow-gray-600 transition-all' type="submit">Register</button>
                </div>)
            }
            </form>
        </div>
      </div>
    </div>
  )
}

export default Home
