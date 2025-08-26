import React from 'react'
import { useDispatch } from 'react-redux'
import { createOrder } from '../../redux/cartSlice'
import { toast } from 'react-toastify'

const Cartİnfo = ({cart,close}) => {

  const dispatch=useDispatch()

  const total=cart.reduce((acc,item)=>acc+(item.amount*item.price),0)
  const shipping= total>=100 || total===0 ? 0 : 20


  const handleClick=()=>{
    dispatch(createOrder())
    toast.success("Ürünler Hazırlanıyor")
    close()
  }

  return (
    <div className='fs-5 text-lg py-5'>
      <p className='flex justify-between'>
        <span className='text-gray-500 font-semibold'>Ara Toplam:</span>
        <span data-testid="subtotal" className='font-semibold text-gray-700'>{total}₺</span>
      </p>
      <p className='flex justify-between py-2'>
        <span className='text-gray-500 font-semibold'>Kargo</span>
        <span data-testid="shipping" className='font-semibold text-gray-700'>{total>100 ? "Ücretsiz" :(shipping+"₺")}</span>
      </p>
      <p className='flex justify-between'>
        <span className='text-gray-500 font-semibold'>Toplam</span>
        <span data-testid="total" className='font-semibold text-gray-700 text-2xl'>{total+shipping}₺</span>
      </p>
      <button disabled={total===0} onClick={handleClick} className='bg-red-500 mt-4 w-full p-2 rounded-md text-white hover:bg-red-600 transition disabled:bg-red-300'>Sipariş Ver</button>
    </div>
  )
}

export default Cartİnfo