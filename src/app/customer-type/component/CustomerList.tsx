"use client"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import React from 'react'

const CustomerList = ({ data = [] }: any) => {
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
        <>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="">ລະຫັດລູກຄ້າ</TableHead>
                        <TableHead>ຊື່ແລະນາມສະກຸນ</TableHead>
                        <TableHead>ເພດ</TableHead>
                        <TableHead>ທີ່ຢູ່</TableHead>
                        <TableHead>ສັນຊາດ</TableHead>
                        <TableHead>ເບີໂທ </TableHead>
                        <TableHead>ວັນທີ່ຊື້ລົດ </TableHead>
                        <TableHead>ວັນທີ່ສ້ອມແປງລ່າສຸດ </TableHead>

                    </TableRow>
                </TableHeader>
                <TableBody>
                    {currentData.map((item: any) => (
                        <TableRow key={item.username} className=" dark:hover:bg-background hover:bg-primary hover:text-foreground">
                            <TableCell className="font-medium">{item.id}</TableCell>
                            <TableCell className="font-medium">{item.fullname}</TableCell>
                            <TableCell>{item.address}</TableCell>
                            <TableCell>{item.phone}</TableCell>
                            <TableCell>{item.nationality}</TableCell>
                            <TableCell>{item.phone}</TableCell>
                            <TableCell>{item.date_buy}</TableCell>
                            <TableCell>{item.date_repair}</TableCell>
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
            <Pagination className="mt-5">
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        />
                    </PaginationItem>

                    {Array.from({ length: totalPages }).map((_, index) => (
                        <PaginationItem key={index}>
                            <PaginationLink
                                isActive={currentPage === index + 1}
                                onClick={() => setCurrentPage(index + 1)}
                            >
                                {index + 1}
                            </PaginationLink>
                        </PaginationItem>
                    ))}

                    <PaginationItem>
                        <PaginationNext
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </>
    )
}

export default CustomerList