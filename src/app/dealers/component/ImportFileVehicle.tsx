"use client";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import React, { useState } from "react";
import * as XLSX from "xlsx";
import Papa from "papaparse";
import { toast } from "sonner"
export interface Data {
    import_date: string;
    title: string;
    color: string;
    car_type: string;
    engine_number: string;
    chassis_number: string;
    status: string;
}

const ImportFileVehicle = () => {
    const [data, setData] = useState<Data[]>([]);

    const parseCSV = (file: File) => {
        return new Promise<Data[]>((resolve, reject) => {
            Papa.parse<Data>(file, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => resolve(results.data),
                error: reject,
            });
        });
    };

    const parseExcel = (file: File) => {
        return new Promise<Data[]>((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                const data = new Uint8Array(e.target?.result as ArrayBuffer);
                const workbook = XLSX.read(data, { type: "array" });

                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const json = XLSX.utils.sheet_to_json<Data>(worksheet);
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
        let parsed: Data[] = [];

        if (ext === "csv") {
            parsed = await parseCSV(file);
        } else if (["xlsx", "xls"].includes(ext || "")) {
            parsed = await parseExcel(file);
        }

        setData(parsed);
    };
    const handleSave = () => {
        // console.log(data);

        const existing = JSON.parse(localStorage.getItem("vehicles") || "[]");

        const existingUsernames = new Set(existing.map((u: any) => u.engine_number));
        // console.log(existingUsernames)
        const newUsers = data.filter((item) => !existingUsernames.has(item.engine_number));
        const updated = [...existing, ...newUsers];

        localStorage.setItem("vehicles", JSON.stringify(updated));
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
                                            <th className="border px-2 py-1 text-sm">import_date</th>
                                            <th className="border px-2 py-1 text-sm">vehicle</th>
                                            <th className="border px-2 py-1 text-sm">type</th>
                                            <th className="border px-2 py-1 text-sm">engine number</th>
                                            <th className="border px-2 py-1 text-sm">chassis number</th>
                                            <th className="border px-2 py-1 text-sm">status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.map((item, i) => (
                                            <tr key={i} className="text-center">
                                                <td className="border px-2 py-1 text-sm">{item.import_date}</td>
                                                <td className="border px-2 py-1 text-sm">{item.title}</td>
                                                <td className="border px-2 py-1 text-sm">{item.color}</td>
                                                <td className="border px-2 py-1 text-sm">{item.car_type}</td>
                                                <td className="border px-2 py-1 text-sm">{item.engine_number}</td>
                                                <td className="border px-2 py-1 text-sm">{item.chassis_number}</td>
                                                <td className="border px-2 py-1 text-sm">{item.status}</td>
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

export default ImportFileVehicle