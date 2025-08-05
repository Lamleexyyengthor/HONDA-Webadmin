"use client"
import { useRouter } from 'next/navigation'
import React from 'react'

const page = () => {
  const route = useRouter()
  return (
    <section suppressHydrationWarning>
      {" < "}<span onClick={() => route.back()} className=' text-foreground text-sm underline cursor-pointer'>Dealer</span>
      <div className=' mt-10 bg-card text-card- rounded-lg p-4'>
        <div className=' flex justify-between gap-20'>
          <div className=' w-50 h-50 bg-gray-300 flex justify-center items-center rounded-lg'>
            Vehicle IMG
          </div>
          <div className='w-full'>
            <p>ວັນທີນຳເຂົ້າ: .....................</p>
            <p>ຊື່ລົດ: .....................</p>
            <p>ສີລົດ: .....................</p>
            <p>ເລກຈັກ: .....................</p>
            <p>ເລກຖັງ: .....................</p>
            <p>ສະຖານະ: .....................</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default page