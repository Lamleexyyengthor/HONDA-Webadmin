"use client";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import React, { useState } from "react";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import { toast } from "sonner"
export interface UserData {
  id: string;
  fullname: string;
  gender: string;
  address: string;
  nationality: string;
  phone: string;
  date_buy: string,
  date_repair: string,
  status:string
}

const ImportFileCustomer = () => {
  const [data, setData] = useState<UserData[]>([]);

  const parseCSV = (file: File) => {
    return new Promise<UserData[]>((resolve, reject) => {
      Papa.parse<UserData>(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => resolve(results.data),
        error: reject,
      });
    });
  };

  const parseExcel = (file: File) => {
    return new Promise<UserData[]>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: "array" });

        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json<UserData>(worksheet);
        resolve(json);
      };

      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase();
    let parsed: UserData[] = [];

    if (ext === "csv") {
      parsed = await parseCSV(file);
    } else if (["xlsx", "xls"].includes(ext || "")) {
      parsed = await parseExcel(file);
    }

    setData(parsed);
  };
  const handleSave = () => {

    const existing = JSON.parse(localStorage.getItem("customers") || "[]");
    console.log(existing);

    const existingUsernames = new Set(existing.map((u: any) => u.id));
    // console.log(existingUsernames)
    const newUsers = data.filter((item) => !existingUsernames.has(item.id));
    const updated = [...existing, ...newUsers];

    localStorage.setItem("customers", JSON.stringify(updated));
    toast(`created`)

    window.location.reload();
    // alert(`Added ${newUsers.length} new dea`);
  }
  return (
    <div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button className='text-white bg-blue-500 hover:bg-blue-700'>Import</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              <h1 className="text-xl font-bold mb-4">Import CSV / Excel</h1>
            </AlertDialogTitle>
            <AlertDialogDescription className=''>
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFile}
                className="mb-4 border p-2"
              />
              <div className='w-[460px] h-[300px] overflow-scroll'>
                <table className="border border-gray-300">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="border px-2 py-1 text-sm">ID</th>
                      <th className="border px-2 py-1 text-sm">Full Name</th>
                      <th className="border px-2 py-1 text-sm">Gender</th>
                      <th className="border px-2 py-1 text-sm">Address</th>
                      <th className="border px-2 py-1 text-sm">Nationality</th>
                      <th className="border px-2 py-1 text-sm">Phone</th>
                      <th className="border px-2 py-1 text-sm">Date_buy</th>
                      <th className="border px-2 py-1 text-sm">Date_repair</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((user, i) => (
                      <tr key={i} className="text-center">
                        <td className="border px-2 py-1 text-sm">{user.id}</td>
                        <td className="border px-2 py-1 text-sm">{user.fullname}</td>
                        <td className="border px-2 py-1 text-sm">{user.gender}</td>
                        <td className="border px-2 py-1 text-sm">{user.address}</td>
                        <td className="border px-2 py-1 text-sm">{user.phone}</td>
                        <td className="border px-2 py-1 text-sm">{user.date_buy}</td>
                        <td className="border px-2 py-1 text-sm">{user.date_repair}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleSave} className=' bg-blue-500 hover:bg-blue-700'>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

export default ImportFileCustomer