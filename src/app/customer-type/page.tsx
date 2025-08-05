"use client"
import React from 'react'
import CustomerList from './component/CustomerList'
import { Input } from '@/components/ui/input'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import * as XLSX from "xlsx";
import Papa from "papaparse";
import ImportFileCustomer from './component/ImportCustomer'

const page = () => {
  const { t } = useTranslation();

  const [data, setData] = React.useState<any>([]);
  const [btnSelected, setBtnSelected] = React.useState<number>(1);
  const [key, setKey] = React.useState<string>("");
  React.useEffect(() => {
    const x = localStorage.getItem("customers");
    if (x) {
      setData(JSON.parse(x))
    }
    setBtnSelected(1)
  }, [])
  
  function getData1() {
    return data.filter((x: any) =>
      x.status.toLowerCase().includes("active")
    );
  }
  function getData2() {
    return data.filter((x: any) =>
      x.status.toLowerCase().includes("ocassional")
    );
  }
  function getData3() {
    return data.filter((x: any) =>
      x.status.toLowerCase().includes("inactive")
    );
  }
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "customer_type");

    XLSX.writeFile(workbook, "exported_customer_type.xlsx");
  };
  return (
    <>
      <div className='mt-5 flex justify-items-end items-center gap-3'>
        <Input type="text" value={key} onChange={(e) => setKey(e.target.value)} className=' bg-background' placeholder={t('search')} />
        <ImportFileCustomer />
        <Button onClick={exportToExcel} className=' text-white bg-green-500 hover:bg-green-700 '>Export</Button>
      </div>
      <div className=' mt-5 w-full grid grid-cols-5 gap-3'>
        <div onClick={() => setBtnSelected(1)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 1 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>ລູກຄ້າປະຈຳ</div>
        <div onClick={() => setBtnSelected(2)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 2 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>ລູກຄ້າບາງຄັ້ງຄາວ</div>
        <div onClick={() => setBtnSelected(3)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 3 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>ລູກຄ້າບໍ່ມາ</div>
        <div onClick={() => setBtnSelected(4)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 4 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>ລູກຄ້າທັງໝົດ</div>

      </div>
      <div className=' mt-5 bg-card rounded-lg    '>
        {data.length > 0 && btnSelected === 1 && <CustomerList data={getData1()} />}
        {data.length > 0 && btnSelected === 2 && <CustomerList data={getData2()} />}
        {data.length > 0 && btnSelected === 3 && <CustomerList data={getData3()} />}
        {data.length > 0 && btnSelected === 4 && <CustomerList data={data} />}
      </div>
    </>
  )
}

export default page