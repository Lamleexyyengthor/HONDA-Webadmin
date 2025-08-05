"use client";

import React, { useState } from "react";
import * as XLSX from "xlsx";
import Papa from "papaparse";

export interface UserData {
    fullname: string;
    username: string;
    phone: string;
    position: "admin" | "manager" | "staff" | "customer";
}

export default function ImportCSVXLSX() {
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

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h1 className="text-xl font-bold mb-4">Import CSV / Excel</h1>
            <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFile}
                className="mb-4"
            />
            <table className="w-full border border-gray-300">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="border px-2 py-1">Full Name</th>
                        <th className="border px-2 py-1">Username</th>
                        <th className="border px-2 py-1">Phone</th>
                        <th className="border px-2 py-1">Position</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((user, i) => (
                        <tr key={i} className="text-center">
                            <td className="border px-2 py-1">{user.fullname}</td>
                            <td className="border px-2 py-1">{user.username}</td>
                            <td className="border px-2 py-1">{user.phone}</td>
                            <td className="border px-2 py-1">{user.position}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
