"use client";
import React from 'react'
import { Button } from '@/components/ui/button'
import { RiFileExcel2Line } from 'react-icons/ri'
import { IoFileTrayOutline } from "react-icons/io5";
import { AddDealer } from './component/AddDealer'
import { DealerList } from './component/DealerList'

const btnTR = ["NCX group", "TR1", "TR2", "TR3", "TR4"]

export default function Dealers() {
  const [dealers, setDealers] = React.useState<any[]>([]);
  const [btnSelected, setBtnSelected] = React.useState("NCX group");

  // โหลด localStorage เฉพาะ client
  React.useEffect(() => {
    const storedDealers = JSON.parse(localStorage.getItem("dealers") || "[]");
    setDealers(storedDealers);
  }, []);

  const handleAddDealer = (newDealer: any) => {
    const updatedDealers = [...dealers, newDealer];
    setDealers(updatedDealers);
    localStorage.setItem("dealers", JSON.stringify(updatedDealers));
  };

  const handleDelete = (username: string) => {
    const updatedDealers = dealers.filter(d => d.username !== username);
    setDealers(updatedDealers);
    localStorage.setItem("dealers", JSON.stringify(updatedDealers));
  };

  const filteredDealers = dealers.filter(d => {
    if (btnSelected === "NCX group") {
      return d.area.toLowerCase().includes("ncx");
    }
    return d.area === btnSelected;
  });

  return (
    <section className='px-10'>
      <div className='flex justify-between items-end mt-5'>
        <div className='flex gap-5'>
          {btnTR.map(item => (
            <div
              key={item}
              onClick={() => setBtnSelected(item)}
              className={`w-36 border rounded-lg p-4 cursor-pointer ease-in-out duration-500 ${btnSelected === item ? 'bg-my-active text-white' : 'bg-gray-200 opacity-50'}`}
            >
              <p className='text-center'>{item}</p>
            </div>
          ))}
        </div>

        <div className='flex gap-3'>
        <AddDealer onSave={handleAddDealer} existingDealers={dealers} />
          <Button className='cursor-pointer bg-green-500 text-white'><RiFileExcel2Line /> export</Button>
        </div>
      </div>

      <div className='bg-card mt-5 rounded-lg shadow-lg'>
        {filteredDealers.length > 0 ? (
          <DealerList data={filteredDealers} onDelete={handleDelete} />
        ) : (
          <div className='w-40 mx-auto flex flex-col justify-center items-center py-10'>
            <IoFileTrayOutline size={30} className='text-my-active' />
            <p className='text-center'>ບໍ່ມີລາຍການສາຂາ</p>
          </div>
        )}
      </div>
    </section>
  )
}
