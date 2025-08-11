"use client"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import React from 'react'
const OrderMotoList = () => {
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
            <p className=' text-lg font-bold'>ລາຍກາຍສັ່ງຊື້ລົດ</p>
            <Table className=' mt-3 '>
                <TableHeader>
                    <TableRow className=' bg-red-50 rounded-lg  overflow-hidden'>
                        <TableHead className="">ເລກທີ</TableHead>
                        <TableHead>ສາຂາ</TableHead>
                        <TableHead>ເບີໂທ</TableHead>
                        <TableHead>ລາຍກາຍສັ່ງຊື້</TableHead>
                        <TableHead>ຈຳນວນ</TableHead>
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
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:" WAVE 110 I",qty:10 , unit:"ຄັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:" WAVE 110 I",qty:10 , unit:"ຄັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:" WAVE 110 I",qty:10 , unit:"ຄັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:" WAVE 110 I",qty:10 , unit:"ຄັນ"},
    {id:"1234",dealers:"soulixai",phone:"02056388013",detail:" WAVE 110 I",qty:10 , unit:"ຄັນ"},

]

export default OrderMotoList