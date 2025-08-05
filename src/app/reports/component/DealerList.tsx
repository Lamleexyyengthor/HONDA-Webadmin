"use client"
import React from 'react'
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
import { useTranslation } from 'react-i18next'
import { Tooltip } from '@/components/ui/tooltip'
const DealerList = () => {
    const {t} = useTranslation();
    const [data,setData] = React.useState<any[]>([])
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="">{t("table.fullname")}</TableHead>
                    <TableHead>{t("table.address")}</TableHead>
                    <TableHead>{t("table.phone")}</TableHead>
                    <TableHead>{t("table.username")}</TableHead>
                    <TableHead>{t("table.password")}</TableHead>
                    <TableHead className="text-right"></TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item: any) => (
                    <TableRow key={item.username} className=" dark:hover:bg-background hover:bg-primary hover:text-foreground">
                        <TableCell className="font-medium">{item.fullname}</TableCell>
                        <TableCell>{item.address}</TableCell>
                        <TableCell>{item.phone}</TableCell>
                        <TableCell>{item.username}</TableCell>
                        <TableCell>{item.password}</TableCell>
                        <TableCell>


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
    )
}

export default DealerList