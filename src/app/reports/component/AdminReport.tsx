import React from 'react'
import { HiArrowLongRight } from "react-icons/hi2";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Chart1 from './Chart1';
import Chart2 from './Chart2';
import { SlWallet } from "react-icons/sl";
import data from '@/locales/reportTTL.json'
import { ChartBarStacked } from './Chart3';
import { ChartPieDonutText } from './Chart4';
const AdminReport = () => {
    return (
        <div>
            <div className=' flex justify-start items-center gap-5'>
                <div className='w-full  p-2 bg-card text-card-foreground gap-3 shadow-lg  rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                    <div className=' flex justify-center font-medium '>
                        <span>ເປົ້າ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>{data.car_sales.target[8].toLocaleString()} {" THB"}</span>

                    </div>
                    <div className='mt-2 flex justify-center font-medium'>
                        <span>ຕົວຈິງ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>{data.car_sales.actual[8].toLocaleString()} {" THB"}</span>
                    </div>
                    <hr className='my-2' />
                    <p className=' text-center '>ຍອດຂາຍລົດປະຈຳເດືອນ</p>
                    {/* <p className=' text-center text-green-500'>110%</p> */}
                </div>
                <div className='w-full  p-2 bg-card text-card-foreground gap-3 shadow-lg  rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                    <div className=' flex justify-center font-medium'>
                        <span>ເປົ້າ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>{data.equipment_sales.target[10].toLocaleString()} {" THB"}</span>
                    </div>
                    <div className='mt-2 flex justify-center font-medium'>
                        <span>ຕົວຈິງ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>{data.equipment_sales.actual[10].toLocaleString()}{" THB"}</span>
                    </div>
                    <hr className='my-2' />
                    <p className=' text-center'>ຍອດຂາຍອາໄຫຼ່ປະຈຳເດືອນ</p>
                    {/* <p className=' text-center text-green-500'>100%</p> */}
                </div>
                <div className='w-full  p-2 bg-card text-card-foreground gap-3 shadow-lg  rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                    <div className=' flex justify-center items-center'>
                        <span>ເປົ້າ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>{data.repair_income.target[10].toLocaleString()}{" THB"}</span>
                    </div>
                    <div className='mt-2 flex justify-center '>
                        <span>ຕົວຈິງ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>{data.repair_income.actual[10].toLocaleString()}{" THB"}</span>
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
                            <ChartBarStacked data={data.car_sales} title={"ຍອດຂາຍລົດ ປະຈຳປີ 2025"} />
                        </TabsContent>
                        <TabsContent value="2">
                            <ChartBarStacked data={data.equipment_sales} title={"ຍອດຂາຍອາໄຫຼ່ ປະຈຳປີ 2025"} />

                        </TabsContent>
                        <TabsContent value="3">
                            <ChartBarStacked data={data.repair_income} title={"ຍອດສ້ອມແປງ ປະຈຳປີ 2025"} />

                        </TabsContent>
                        <TabsContent value="4">
                            <ChartBarStacked data={data.customer} title={"ຍອດລູກຄ້າ ປະຈຳປີ 2025"} />
                        </TabsContent>
                    </Tabs>
                </div>
                <div className='w-full mt-14 bg-card text-card-foreground rounded-lg'>
                    <ChartPieDonutText data={[data.car_sales.target.tt, data.equipment_sales.target.tt, data.repair_income.target.tt]} />
                </div>
                {/* <div className='w-full mt-3 grid grid-cols-1 gap-3'>
                    <div className=' bg-card p-4 rounded-lg shadow-lg border'>
                        <div className=' w-8 h-8 bg-green-200 rounded-full flex justify-center items-center'>
                            <SlWallet size={20} className=' text-green-500' />
                        </div>
                        <div>
                            <p className=' text-card-foreground text-sm '>ມູນຄ່າຍອດຂາຍທັງໝົດ</p>
                            <p className=' text-card-foreground text-lg font-bold'>35,000,000 ກີບ </p>
                        </div>
                    </div>
                    <div className=' bg-card p-4 rounded-lg shadow-lg border'>
                        <div className=' w-8 h-8 bg-blue-200 rounded-full flex justify-center items-center'>
                            <SlWallet size={20} className=' text-blue-500' />
                        </div>
                        <div>
                            <p className=' text-card-foreground text-sm '>ມູນຄ່າຍອດສ້ອມແປງທັງໝົດ</p>
                            <p className=' text-card-foreground text-lg font-bold'>10,000,000 ກີບ </p>
                        </div>
                    </div>
                    <div className=' bg-card p-4 rounded-lg shadow-lg border'>
                        <div className=' w-8 h-8 bg-sky-200 rounded-full flex justify-center items-center'>
                            <SlWallet size={20} className=' text-sky-500' />
                        </div>
                        <div>
                            <p className=' text-card-foreground text-sm '>ມູນຄ່າຍອດຂາຍອາໄຫຼ່ທັງໝົດ</p>
                            <p className=' text-card-foreground text-lg font-bold'>15,000,000 ກີບ </p>
                        </div>
                    </div>
                </div> */}
            </div>
        </div>
    )
}

export default AdminReport