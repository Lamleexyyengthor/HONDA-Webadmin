"use client"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import Link from "next/link";
import { useTranslation } from "react-i18next"
import { FaRegEye } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { Edit } from "./Edit";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import React from "react";



export function VehicleList({ data = [] }: any) {
    const { t } = useTranslation()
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
                        <TableHead className="">{t("vehicle.import_date")}</TableHead>
                        <TableHead>{t("vehicle.title")}</TableHead>
                        <TableHead>{t("vehicle.color")}</TableHead>
                        <TableHead>{t("vehicle.car_type")}</TableHead>
                        <TableHead>{t("vehicle.engine_number")}</TableHead>
                        <TableHead>{t("vehicle.chassis_number")}</TableHead>
                        <TableHead>{t("vehicle.status")}</TableHead>
                        <TableHead className="text-right">

                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {currentData.map((item: any) => (
                        <TableRow key={item.username} className=" dark:hover:bg-background hover:bg-primary hover:text-foreground">
                            <TableCell className="font-medium">{item.import_date}</TableCell>
                            <TableCell>{item.title}</TableCell>
                            <TableCell>{item.color}</TableCell>
                            <TableCell>{item.car_type}</TableCell>
                            <TableCell>{item.engine_number}</TableCell>
                            <TableCell>{item.chassis_number}</TableCell>
                            <TableCell>{item.status}</TableCell>
                            <TableCell>
                                <div className=" flex justify-center items-center gap-3">
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Link href={"/dealers/detail/vehicle/?data=" + encodeURIComponent(JSON.stringify(item))}>
                                                <FaRegEye size={20} className=" text-blue-500 " />
                                            </Link>
                                            {/* <Button variant="outline">Hover</Button> */}
                                        </TooltipTrigger>
                                        <TooltipContent >
                                            <p className=" text-card-foreground">{t('table.eye')}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                    {/* <Edit data={item} /> */}
                                </div>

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