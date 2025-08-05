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
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import OnDealerReport from './OneDealerReport';
// import { Slider } from '@/components/ui/slider'
import { IoIosArrowRoundBack } from "react-icons/io";

const DealerReport = () => {
    const { t } = useTranslation();
    const [data, setData] = React.useState<any[]>([]);
    const [selectedDealer, setSelectedDealer] = React.useState<any>(null);
    React.useEffect(() => {
        fetchdata()
    }, [])
    const fetchdata = () => {
        const data = localStorage.getItem("dealers")
        if (data) {
            const x = JSON.parse(data);
            setData(x)
        }
    }
    return (
        <div className=' bg-card text-card-foreground p-4 mt-5 rounded-lg'>
            {
                selectedDealer ?
                    <div>

                        <p className=' mb-3 flex justify-start gap-3 items-center'><span onClick={()=>{setSelectedDealer(null)}}><IoIosArrowRoundBack size={20 }/></span>ລາຍງານ ຕົວແທນ: {selectedDealer.fullname}</p>
                        <OnDealerReport />
                    </div>
                    :
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="">{t("table.fullname")}</TableHead>
                                <TableHead>{t("table.address")}</TableHead>
                                <TableHead>{t("table.phone")}</TableHead>
                                <TableHead>{t("table.username")}</TableHead>
                                <TableHead>ຜົນງານ</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map((item: any) => (
                                <TableRow key={item.username} onClick={() => setSelectedDealer(item)} className=" dark:hover:bg-background hover:bg-primary hover:text-foreground">
                                    <TableCell className="font-medium">{item.fullname}</TableCell>
                                    <TableCell>{item.address}</TableCell>
                                    <TableCell>{item.phone}</TableCell>
                                    <TableCell>{item.username}</TableCell>
                                    <TableCell>
                                        <p>{item.achievement} %</p>
                                        <Progress value={item.achievement} className={
                                            cn(
                                                "h-2 bg-gray-200 rounded-md",
                                                item.achievement >= 80
                                                    ? "[&>div]:bg-green-500"
                                                    : item.achievement >= 50
                                                        ? "[&>div]:bg-yellow-500"
                                                        : "[&>div]:bg-red-500"
                                            )
                                        } />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
            }
        </div>
    )
}

export default DealerReport