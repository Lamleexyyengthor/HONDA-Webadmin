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
const btnTR = ["NCX group", "TR1", "TR2", "TR3", "TR4"]
import { IoIosArrowRoundBack } from "react-icons/io";
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { FaRegEye } from 'react-icons/fa6';
import Dealer from '@/locales/reportDL.json'
import { HiArrowLongRight } from "react-icons/hi2";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Chart1 from './Chart1';
import Chart2 from './Chart2';
import { SlWallet } from "react-icons/sl";
import data from '@/locales/reportTTL.json'
import { ChartBarStacked } from './Chart3';
import { ChartPieDonutText } from './Chart4';
const DealerReport = () => {
    const { t } = useTranslation();
    const [data, setData] = React.useState<any[]>([]);
    const [selectedDealer, setSelectedDealer] = React.useState<any>(null);
    const [btnSelected, setBtnSelected] = React.useState("NCX group")
    React.useEffect(() => {
        // fetchdata()
        const data = Dealer.filter((x) =>
            x.area === btnSelected
        );
        setData(data)
    }, [btnSelected]);

    console.log(selectedDealer)
    return (
        <div className=' bg-card text-card-foreground p-4 mt-5 rounded-lg'>
            {
                selectedDealer ?
                    <div>
                        <p className=' mb-3 flex justify-start gap-3 items-center'><span onClick={() => { setSelectedDealer(null) }}><IoIosArrowRoundBack size={20} /></span>ລາຍງານ ຕົວແທນ: {selectedDealer.name}</p>
                        <div>
                            <div className=' flex justify-start items-center gap-5'>
                                <div className='w-full  p-2 bg-card text-card-foreground gap-3 shadow-lg  rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                                    <div className=' flex justify-center font-medium '>
                                        <span>ເປົ້າ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>{selectedDealer.reports.car_sales?.target[8].toLocaleString()} {" THB"}</span>

                                    </div>
                                    <div className='mt-2 flex justify-center font-medium'>
                                        <span>ຕົວຈິງ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>{selectedDealer.reports.car_sales?.actual[8].toLocaleString()} {" THB"}</span>
                                    </div>
                                    <hr className='my-2' />
                                    <p className=' text-center '>ຍອດຂາຍລົດປະຈຳເດືອນ</p>
                                    {/* <p className=' text-center text-green-500'>110%</p> */}
                                </div>
                                <div className='w-full  p-2 bg-card text-card-foreground gap-3 shadow-lg  rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                                    <div className=' flex justify-center font-medium'>
                                        <span>ເປົ້າ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>{selectedDealer.reports.equipment_sales?.target[10].toLocaleString()} {" THB"}</span>
                                    </div>
                                    <div className='mt-2 flex justify-center font-medium'>
                                        <span>ຕົວຈິງ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>{selectedDealer.reports.equipment_sales?.actual[10].toLocaleString()}{" THB"}</span>
                                    </div>
                                    <hr className='my-2' />
                                    <p className=' text-center'>ຍອດຂາຍອາໄຫຼ່ປະຈຳເດືອນ</p>
                                    {/* <p className=' text-center text-green-500'>100%</p> */}
                                </div>
                                <div className='w-full  p-2 bg-card text-card-foreground gap-3 shadow-lg  rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                                    <div className=' flex justify-center items-center'>
                                        <span>ເປົ້າ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>{selectedDealer.reports.repair_income?.target[10].toLocaleString()}{" THB"}</span>
                                    </div>
                                    <div className='mt-2 flex justify-center '>
                                        <span>ຕົວຈິງ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>{selectedDealer.reports.repair_income?.actual[10].toLocaleString()}{" THB"}</span>
                                    </div>
                                    <hr className='my-2 ' />
                                    <p className=' text-center '>ຍອດສ້ອມແປງປະຈຳເດືອນ</p>
                                    {/* <p className=' text-center text-green-500'>80%</p> */}
                                </div>
                                <div className='w-full  p-2 bg-card text-card-foreground gap-3 shadow-lg  rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                                    <div className=' flex justify-center items-center'>
                                        <span>ລູກຄ້າໃໝ່</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>10 ຄົນ</span>
                                    </div>
                                    <div className='mt-2 flex justify-center items-center'>
                                        <span>ລູກຄ້າເກົ່າ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>5 ຄົນ</span>
                                    </div>
                                    <div className='mt-2 flex justify-center items-center '>
                                        <span>ລູກຄ້າບໍ່ເຂົ້າມາດົນ</span>
                                        <HiArrowLongRight size={30} />
                                        <span className=' text-yellow-500 text-lg'>5 ຄົນ</span>
                                    </div>
                                    {/* <hr className='my-2' /> */}
                                    {/* <p className=' text-center  '>ຍອດລູກຄ້າປະຈຳເດືອນ</p> */}
                                    {/* <p className=' text-center text-yellow-500'>50%</p> */}
                                </div>
                            </div>
                            <div className=' flex justify-between gap-5 '>
                                <div className='w-full mt-3 bg-card text-card-foreground rounded-lg'>
                                    <Tabs defaultValue="1" className="w-full">
                                        <TabsList className=' bg-gray-200 dark:bg-accent'>
                                            <TabsTrigger value="1">ຍອດຂາຍລົດ</TabsTrigger>
                                            <TabsTrigger value="2">ຍອດຂາຍອາໄຫຼ່</TabsTrigger>
                                            <TabsTrigger value="3">ຍອດສ້ອມແປງ</TabsTrigger>
                                            <TabsTrigger value="4">ລູກຄ້າ</TabsTrigger>

                                        </TabsList>
                                        <TabsContent value="1">
                                            <ChartBarStacked data={selectedDealer.reports.car_sales} title={"ຍອດຂາຍລົດ ປະຈຳປີ 2025"} />
                                        </TabsContent>
                                        <TabsContent value="2">
                                            <ChartBarStacked data={selectedDealer.reports.equipment_sales} title={"ຍອດຂາຍອາໄຫຼ່ ປະຈຳປີ 2025"} />

                                        </TabsContent>
                                        <TabsContent value="3">
                                            <ChartBarStacked data={selectedDealer.reports.repair_income} title={"ຍອດສ້ອມແປງ ປະຈຳປີ 2025"} />

                                        </TabsContent>
                                        <TabsContent value="4">
                                            <ChartBarStacked data={selectedDealer.reports.customer} title={"ຍອດລູກຄ້າ ປະຈຳປີ 2025"} />
                                        </TabsContent>
                                    </Tabs>
                                </div>
                                <div className='w-full mt-14 bg-card text-card-foreground rounded-lg'>
                                    <ChartPieDonutText data={[selectedDealer.reports.car_sales?.target?.tt, selectedDealer.reports.equipment_sales?.target?.tt, selectedDealer.reports.repair_income?.target?.tt]} />
                                </div>
                            </div>
                        </div>
                    </div>
                    :
                    <>
                        <div className='flex justify-start gap-5'>
                            {
                                btnTR.map((item) => {
                                    return (
                                        <div key={item} onClick={() => setBtnSelected(item)} className={`w-36 border rounded-lg p-4 ease-in-out duration-500 cursor-pointer ${btnSelected === item ? 'bg-my-active text-white' : 'bg-gray-200 opacity-50'}`}>
                                            <p className=' text-center '>{item}</p>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className=' mt-5 bg-card text-foreground border shadow-lg rounded-lg overflow-hidden'>
                            <Table className=' '>
                                <TableHeader>
                                    <TableRow className='bg-my-active hover:bg-my-active '>
                                        <TableHead className="text-white text-center">ໂຕແທນ</TableHead>
                                        <TableHead className="text-white text-center">ເບີໂທ</TableHead>
                                        <TableHead className="text-white text-center">ຜົນງານ</TableHead>

                                        <TableHead className="text-white text-center">ພາກ</TableHead>
                                        <TableHead className="text-white text-center">ທີ່ຕັ້ງ</TableHead>
                                        <TableHead></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {data.map((item: any) => (
                                        <TableRow key={item.name} className=" ">
                                            <TableCell className=" text-center">{item.name}</TableCell>
                                            <TableCell className=' text-center'>{item.phone}</TableCell>
                                            <TableCell>
                                                <p>{item.reports.percent.tt} %</p>

                                                <Progress value={item.reports.percent.tt} className={
                                                    cn(
                                                        "h-2 bg-gray-200 rounded-md",
                                                        item.reports.percent.tt >= 80
                                                            ? "[&>div]:bg-green-500"
                                                            : item.reports.percent.tt >= 50
                                                                ? "[&>div]:bg-yellow-500"
                                                                : "[&>div]:bg-red-500"
                                                    )
                                                } />
                                            </TableCell>
                                            <TableCell className=' text-center'>{item.area}</TableCell>
                                            <TableCell className=' text-center'>{item.address}</TableCell>
                                            <TableCell>
                                                <div onClick={() => setSelectedDealer(item)}>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <FaRegEye size={20} className=" text-blue-500 " />
                                                        </TooltipTrigger>
                                                        <TooltipContent >
                                                            <p className=" text-card">{t('table.eye')}</p>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </div>
                                            </TableCell>

                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </>
            }
        </div>
    )
}

export default DealerReport