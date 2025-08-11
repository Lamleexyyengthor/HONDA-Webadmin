"use client"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { FaSort } from "react-icons/fa";
import React from 'react'
const OrderList = () => {
    const itemsPerPage = 10;
    const [currentPage, setCurrentPage] = React.useState(1);
    const [currentData, setCurrentData] = React.useState<any>([]);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = data.slice(startIndex, endIndex);

    const totalPages = Math.ceil(data.length / itemsPerPage);

    React.useEffect(() => {
        setCurrentData(paginatedData)
    }, [])
    React.useEffect(() => {
        setCurrentData(paginatedData)
    }, [currentPage])
    return (
        <div className=' w-full '>
            <p className=' text-lg font-bold'>ລາຍກາຍສັ່ງຊື້ອາໄຫຼ່</p>
            <Table className=' mt-3 rounded-lg  overflow-hidden'>
                <TableHeader>
                    <TableRow className=' bg-blue-50 hover:bg-blue-50 '>
                        <TableHead className=" text-center">ເລກທີ</TableHead>
                        <TableHead className=" text-center">ສາຂາ</TableHead>
                        <TableHead className=" text-center">ເບີໂທ</TableHead>
                        <TableHead className=" text-center">ລາຍກາຍສັ່ງຊື້</TableHead>
                        <TableHead className=" text-center">ຈຳນວນ</TableHead>
                        <TableHead className=" text-center">ສະຖານະ</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item: any) => (
                        <TableRow key={item.id} className="">
                            <TableCell className="font-medium">{item.id}</TableCell>
                            <TableCell className=" text-center">{item.dealers}</TableCell>
                            <TableCell className=" text-center">{item.phone}</TableCell>
                            <TableCell className=" text-center">{item.detail}</TableCell>
                            <TableCell className=" text-center">{item.qty + " " + item.unit}</TableCell>
                            <TableCell className=" text-center">
                                <span className={`px-2 text-white shadow-sm rounded-full ${item.status === "active" ? 'bg-green-300' : item.status === 'padding' ? 'bg-amber-300' : 'bg-red-300'}`}>{item.status}</span>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                {/* <TableFooter>
                        <TableRow>
                            <TableCell colSpan={3}>Total</TableCell>
                            <TableCell className="text-right">$2,500.00</TableCell>
                        </TableRow>
                    </TableFooter> */}
            </Table>
        </div>
    )
}
const data = [
    { id: "1234", dealers: "soulixai", phone: "02056388013", detail: "ຢາງລົດ", qty: 10, unit: "ອັນ" ,status:"active" },
    { id: "1234", dealers: "soulixai", phone: "02056388013", detail: "ຢາງລົດ", qty: 10, unit: "ອັນ" ,status:"active" },
    { id: "1234", dealers: "soulixai", phone: "02056388013", detail: "ຢາງລົດ", qty: 10, unit: "ອັນ" ,status:"active" },
    { id: "1234", dealers: "soulixai", phone: "02056388013", detail: "ຢາງລົດ", qty: 10, unit: "ອັນ" ,status:"active" },
    { id: "1234", dealers: "soulixai", phone: "02056388013", detail: "ຢາງລົດ", qty: 10, unit: "ອັນ" ,status:"active" },

]

export default OrderList