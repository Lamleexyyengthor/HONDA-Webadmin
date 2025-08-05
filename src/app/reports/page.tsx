"use client"
import React from 'react'
import AdminReport from './component/AdminReport';
import DealerReport from './component/DealerReport';

const page = () => {
  const [btnSelected, setBtnSelected] = React.useState<number>(1);
  return (
    <div>
      <div className='mt-5 flex gap-4 w-1/3'>
        <div onClick={() => setBtnSelected(1)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 1 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>ລາຍລະອຽດທົ່ວປະເທດ</div>
        <div onClick={() => setBtnSelected(2)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 2 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>ລາຍລະອຽດແຕ່ລະສາຂາ</div>
      </div>
      <div className=' mt-5'>
        {
          btnSelected === 1 && <AdminReport />
        }
        {
          btnSelected === 2 && <DealerReport />
        }
      </div>
    </div>
  )
}

export default page