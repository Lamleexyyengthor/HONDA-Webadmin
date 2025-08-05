// import { Input } from '@/components/ui/input'
"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { DealerList } from './component/DealerList'
import ImportFileDealer from './component/ImportFileDealer'
import * as XLSX from "xlsx";
import Papa from "papaparse";

export default function Dealers() {
  const [user, setUser] = React.useState<any>([]);
  const [data, setData] = React.useState<any>([]);

  const [key, setKey] = React.useState<string>("");

  const { t } = useTranslation();

  React.useEffect(() => {
    fetchdata()
  }, []);
  React.useEffect(() => {
    if (key !== "") {
      setUser(searchUsers());
    }
  }, [key]);

  const fetchdata = () => {
    const data = localStorage.getItem("dealers")
    if (data) {
      const x = JSON.parse(data);
      setUser(x);
      setData(x)
    }
  }


  function searchUsers() {
    const lowerKeyword = key.toLowerCase();

    return data.filter((user: any) =>
      user.fullname.toLowerCase().includes(lowerKeyword) ||
      user.address.toLowerCase().includes(lowerKeyword) ||
      user.phone.toString().toLowerCase().includes(lowerKeyword)
    );
  }
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "dealers");

    XLSX.writeFile(workbook, "exported_dealers.xlsx");
  };
  return (
    <section className='' suppressHydrationWarning>
      <span className=' text-foreground text-sm underline'>Dealer</span>
      <div className='mt-5 flex justify-items-end items-center gap-3'>
        <Input type="text" value={key} onChange={(e) => setKey(e.target.value)} className=' bg-background' placeholder={t('search')} />
        <ImportFileDealer />
        <Button onClick={exportToExcel} className=' text-white bg-green-500 hover:bg-green-700 '>Export</Button>
      </div>
      <div className=' bg-card p-4 mt-5 rounded-lg'>
        <DealerList data={user} />
      </div>
    </section>
  )
}

