import React from 'react'
import AmountPicker from './amountPicker'


const Cartİtem = ({item}) => {

    
  return (
    <div className='flex items-center justify-between border-b py-5 gap-5'>
        <div className='flex items-center gap-1'>
            <img src={item.image} alt="" className='w-[80px] md:w-[100px]' />
            <div>
                <h1 className='text-lg md:text-xl font-semibold'>{item.name}</h1>
                <p className='text-gray-500 md:text-lg'>{item.type==="cup" ? "Bardakta" : "Külahta"}</p>
            </div>
        </div>
        <div className='flex items-center gap-3'>
            <AmountPicker item={item} />
            <p className='text-lg md:text-xl text-end min-w-[70px] font-semibold text-gray-500'>
                {item.price * item.amount}₺
            </p>
        </div>
    </div>
  )
}

export default Cartİtem