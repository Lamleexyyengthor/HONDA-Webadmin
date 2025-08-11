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
        <div className=' w-full'>
            <p className=' text-lg font-bold'>ລາຍກາຍສັ່ງຊື້ອາໄຫຼ່</p>
            <Table className=' mt-3 '>
                <TableHeader>
                    <TableRow className=' bg-blue-50 rounded-lg  overflow-hidden'>
                        <TableHead className=""><p className=' flex justify-center items-center'>ເລກທີ <FaSort/></p></TableHead>
                        <TableHead><p className=' flex justify-center items-center'>ສາຂາ <FaSort/></p></TableHead>
                        <TableHead><p className=' flex justify-center items-center'>ເບີໂທ <FaSort/></p></TableHead>
                        <TableHead><p className=' flex justify-center items-center'>ລາຍກາຍສັ່ງຊື້<FaSort/></p></TableHead>
                        <TableHead><p className=' flex justify-center items-center'>ຈຳນວນ <FaSort/></p></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item: any) => (
                        <TableRow key={item.id} className=" dark:hover:bg-background hover:bg-primary hover:text-foreground py-2 bg-gray-50">
                            <TableCell className="font-medium">{item.id}</TableCell>
                            <TableCell className="font-medium">{item.dealers}</TableCell>
                            <TableCell>{item.phone}</TableCell>
                            <TableCell>{item.detail}</TableCell>
                            <TableCell>{item.qty + " "+ item.unit}</TableCell>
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
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:"ຢາງລົດ",qty:10 , unit:"ອັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:"ຢາງລົດ",qty:10 , unit:"ອັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:"ຢາງລົດ",qty:10 , unit:"ອັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:"ຢາງລົດ",qty:10 , unit:"ອັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:"ຢາງລົດ",qty:10 , unit:"ອັນ"},

]

export default OrderList