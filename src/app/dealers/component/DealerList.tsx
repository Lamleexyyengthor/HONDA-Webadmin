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



export function DealerList({ data = [] }: any) {
    const { t } = useTranslation()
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
                            <div className=" flex justify-center items-center gap-3">
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Link href={"/dealers/detail?data="+encodeURIComponent(JSON.stringify(item))}>
                                            <FaRegEye size={20} className=" text-blue-500 " />
                                        </Link>
                                        {/* <Button variant="outline">Hover</Button> */}
                                    </TooltipTrigger>
                                    <TooltipContent >
                                        <p className=" text-card-foreground">{t('table.eye')}</p>
                                    </TooltipContent>
                                </Tooltip>
                                <Edit data={item} />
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
    )
}

