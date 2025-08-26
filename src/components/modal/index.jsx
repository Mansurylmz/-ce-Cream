import React from 'react'
import Cartİtem from './cartItem'
import Cartİnfo from './cartInfo'
import { IoClose } from 'react-icons/io5'
import { useSelector } from 'react-redux'

const Modal = ({isOpen,close}) => {
    const {cart}=useSelector((store)=>store)
    
  return (
    isOpen && (
        <div data-testid="modal" className='fixed grid place-items-center inset-0 bg-black/30 backdrop-blur-sm z-[9999] '>
        <div className='bg-white p-5 rounded-lg w-[90%] md:w-[600px] text-black '>
            <div className='border-b flex justify-between fs-5 pb-3 max-md:text-lg'>
                <h1 className='font-semibold'>Sipariş</h1>
                <button data-testid="close" onClick={close} className='border p-2 rounded-md hover:bg-gray-300/50 transition'><IoClose/></button>
            </div> 
            <div className='py-5 border-b'>
                {cart.length===0 ? <p className='text-center font-semibold text-gray-600 text-lg'>Henüz sepete bir ürün eklenmedi</p> : cart.map((item,key)=><Cartİtem key={key} item={item}/>)}
            </div>
            <Cartİnfo cart={cart} close={close} />
        </div>
    </div>
    )
  )
}

export default Modal