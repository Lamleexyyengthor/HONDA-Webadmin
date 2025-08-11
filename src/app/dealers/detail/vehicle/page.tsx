"use client"
import { AspectRatio } from '@/components/ui/aspect-ratio'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'

const page = () => {
  const route = useRouter()
  return (
    <section suppressHydrationWarning className=' px-10 '>
      <div className=' mt-3'>
        {" < "}<span onClick={() => route.back()} className='w-20 text-foreground text-sm underline cursor-pointer'>ກັບຄືນ</span>
      </div>
      <div className='flex justify-between items-start gap-5'>
        <div className=' mt-5 w-full h-[400px] bg-card shadow-lg border rounded-lg flex justify-center items-center'>
          <Image src="/wave100s.png" alt="Image" className="rounded-md object-cover w-full" width={100} height={100} />
        </div>
        <div className=' mt-5 w-full h-[400px] p-5 bg-card shadow-lg border rounded-lg '>
          <p>ວັນທີນຳເຂົ້າ: .....................</p>
          <p>ຊື່ລົດ: .....................</p>
          <p>ສີລົດ: .....................</p>
          <p>ເລກຈັກ: .....................</p>
          <p>ເລກຖັງ: .....................</p>
          <p>ສະຖານະ: .....................</p>
        </div>
      </div>
    </section>
  )
}

export default page