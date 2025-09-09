import React from 'react'

export default function SloganHome() {
  return (
    <span className='absolute left-1/2 bottom-[6rem] -translate-x-1/2 flex flex-col justify-center transform'>
        <h2 className='font-alef font-bold text-2xl'>Donde tus ideas toman altura</h2>
        <div className='flex justify-between mt-10'>
            <button type="button" className='w-[200px] rounded-[12px] shadow-tomato h-12 text-white text-sm bg-redTomato'>Hablemos</button>
            <button type="button" className='w-[200px] rounded-[12px] shadow-golden h-12 text-white text-sm bg-golden'>Nuestro trabajo</button>
        </div>
    </span>
  )
}
