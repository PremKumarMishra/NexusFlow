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
    <div className='flex flex-row w-full h-full bg-red-400'>
        <Modal isOpen={modal.isOpen}
            type={modal.type}
            title={modal.title}
            message={modal.message}
            onClose={closeModal}/>
      <div>
      </div>
      <div className='flex flex-col p-2'>
        <div className='flex flex-col'>
            <div className='flex'>
                <button className='uppercase' onClick={() => {setFormData(initialFormData);setTabIdx(0)}}>login</button>
                <button className='uppercase' onClick={() => {setFormData(initialFormData);setTabIdx(1)}}>register</button>
            </div>
            <form onSubmit={onFormSubmit} method="post">
            {
                (tabIdx == 0 ? 
                <div className='flex flex-col'>
                    <h3 className='uppercase'>email</h3>
                    <input name="email" type="email" value={formData.email} onChange={changePropValue}/>
                    <h3 className='uppercase'>password</h3>
                    <input name="password" type="password" value={formData.password} onChange={changePropValue}/>
                    <button type="submit">Login</button>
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
