import React, { useMemo } from 'react'
import { useContext,createContext,useCallback,useRef,useState } from 'react'
import Modal from '../components/Modal';

const modalContext = createContext(null);
const ModalContext = ({children}) => {
    const [modal,setModal] = useState({ isOpen: false, type: 'info', title: '', message: '' });
    const showError = useCallback((message,title = 'Error')=>
    {
        setModal({isOpen:true,type:'error',message,title});
    },[])

    const showInfo = useCallback((message,title = 'Info') => {
        setModal({isOpen:true,type:'info',message,title});
    },[])

    const closeModal = useCallback(()=> 
    {
        setModal((prev) => ({...prev,isOpen:false}));
    },[])

    const actions = useMemo(()=>({showInfo,showError,closeModal}),[showError,showInfo,closeModal])

    return (
        <modalContext.Provider value={actions}>
            {children}
            <Modal {...modal} onClose={closeModal}/>
        </modalContext.Provider>
    )
}

export default ModalContext
export const useModal = () => useContext(modalContext);
