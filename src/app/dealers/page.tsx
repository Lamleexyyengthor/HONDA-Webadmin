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
import { ChartPieLegend } from './component/Chart'
import ShowItem from './component/ShowItem'
import Dealer from "@/locales/reportDL.json"
import { IoFileTrayOutline } from "react-icons/io5";
import { RiFileExcel2Line } from 'react-icons/ri'
import { IoAdd } from "react-icons/io5";
import { AddDealer } from './component/AddDealer'
const btnTR = ["NCX group", "TR1", "TR2", "TR3", "TR4"]
export default function Dealers() {
  const [user, setUser] = React.useState<any>([]);
  const [data, setData] = React.useState<any>([]);

  const [key, setKey] = React.useState<string>("");
  const [btnSelected, setBtnSelected] = React.useState("NCX group")
  const { t } = useTranslation();

  React.useEffect(() => {
    // fetchdata()
    const data = Dealer.filter((x) =>
      x.area === btnSelected
    );
    setData(data)
  }, []);
  React.useEffect(() => {
    // fetchdata()
    const data = Dealer.filter((x) =>
      x.area === btnSelected
    );
    setData(data)
  }, [btnSelected]);

  React.useEffect(() => {
    if (key !== "") {
      setUser(searchUsers());
    }
  }, [key]);

  // const fetchdata = () => {
  //   const data = localStorage.getItem("dealers")
  //   if (data) {
  //     const x = JSON.parse(data);
  //     setUser(x);
  //     setData(x)
  //   }
  // }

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
    <section className='px-10' suppressHydrationWarning >
      <span className=' text-foreground text-sm underline'>Dealer</span>
      {/* <div className='mt-5 flex justify-items-end items-center gap-3'>
        <Input type="text" value={key} onChange={(e) => setKey(e.target.value)} className=' bg-background' placeholder={t('search')} />
        <ImportFileDealer />
        <Button onClick={exportToExcel} className=' text-white bg-green-500 hover:bg-green-700 '>Export</Button>
      </div> */}
      <div className=' flex justify-between items-end'>
        <div className=' mt-5 flex justify-start gap-5'>
          {
            btnTR.map((item) => {
              return (
                <div key={item} onClick={() => setBtnSelected(item)} className={`w-36 border rounded-lg p-4 ease-in-out duration-500 cursor-pointer ${btnSelected === item ? 'bg-my-active text-white' : 'bg-gray-200 opacity-50'}`}>
                  <p className=' text-center '>{item}</p>
                </div>
              )
            })
          }
        </div>
        <div className=' flex justify-start gap-3'>
          <AddDealer/>
          <Button className='cursor-pointer bg-green-500 text-white'><RiFileExcel2Line /> export</Button>
        </div>
      </div>

      <div className=' bg-card mt-5 rounded-lg  shadow-lg'>
        {
          data.length > 0 ? <DealerList data={data} /> :
            <div className=' w-40 mx-auto flex flex-col justify-center items-center'>
              <IoFileTrayOutline size={30} className=' block text-my-active' />
              <p className='text-center'>ບໍ່ມີລາຍການສາຂາ</p>
            </div>
        }
      </div>
    </section>
  )
}

