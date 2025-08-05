import React from 'react'
import { HiArrowLongRight } from "react-icons/hi2";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Chart1 from './Chart1';
import Chart2 from './Chart2';
import { SlWallet } from "react-icons/sl";


const OnDealerReport = () => {
    return (
        <div>
            <div className=' flex justify-start items-center gap-5'>
                <div className='w-[200px] bg-card text-card-foreground rounded-lg p-4 border shadow-lg'>
                    <div className=' flex justify-center font-medium'>
                        <span>ເປົ້າ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>100 ຄັນ</span>
                    </div>
                    <div className='mt-2 flex justify-center font-medium'>
                        <span>ຕົວຈິງ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>110 ຄັນ</span>
                    </div>
                    <hr className='my-2' />
                    <p className=' text-center font-bold '>ຍອດຂາຍລົດປະຈຳເດືອນ</p>
                    <p className=' text-center text-green-500'>110%</p>
                </div>
                <div className='w-[250px] bg-card text-card-foreground rounded-lg p-4 border shadow-lg'>
                    <div className=' flex justify-center font-medium'>
                        <span>ເປົ້າ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>10,000,000 ກີບ</span>
                    </div>
                    <div className='mt-2 flex justify-center font-medium'>
                        <span>ຕົວຈິງ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>10,000,000 ກີບ</span>
                    </div>
                    <hr className='my-2' />
                    <p className=' text-center font-bold '>ຍອດຂາຍອາໄຫຼ່ປະຈຳເດືອນ</p>
                    <p className=' text-center text-green-500'>100%</p>
                </div>
                <div className='w-[200px] bg-card text-card-foreground rounded-lg p-4 border shadow-lg'>
                    <div className=' flex justify-center font-medium'>
                        <span>ເປົ້າ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>50 ຄັນ</span>
                    </div>
                    <div className='mt-2 flex justify-center font-medium'>
                        <span>ຕົວຈິງ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>40 ຄັນ</span>
                    </div>
                    <hr className='my-2' />
                    <p className=' text-center font-bold '>ຍອດສ້ອມແປງປະຈຳເດືອນ</p>
                    <p className=' text-center text-green-500'>80%</p>
                </div>
                <div className='w-[200px] bg-card text-card-foreground rounded-lg p-4 border shadow-lg'>
                    <div className=' flex justify-center font-medium'>
                        <span>ເປົ້າ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>10 ຄົນ</span>
                    </div>
                    <div className='mt-2 flex justify-center font-medium'>
                        <span>ຕົວຈິງ</span>
                        <HiArrowLongRight size={30} />
                        <span className=' text-yellow-500 text-lg'>5 ຄົນ</span>
                    </div>
                    <hr className='my-2' />
                    <p className=' text-center font-bold '>ຍອດລູກຄ້າໃໝ່ປະຈຳເດືອນ</p>
                    <p className=' text-center text-yellow-500'>50%</p>
                </div>
            </div>
            <div className='w-full mt-5 bg-card text-card-foreground rounded-lg p-4'>
                <Tabs defaultValue="1" className="w-full">
                    <TabsList className=' bg-gray-200 dark:bg-accent'>
                        <TabsTrigger value="1">ຍອດຂາຍລົດ</TabsTrigger>
                        <TabsTrigger value="2">ຂາຍອາໄຫຼ່</TabsTrigger>
                        <TabsTrigger value="3">ສ້ອມແປງ</TabsTrigger>
                        <TabsTrigger value="4">ລູກຄ້າ</TabsTrigger>

                    </TabsList>
                    <TabsContent value="1">
                        <div className='w-full'>
                            <Chart1 />
                        </div>
                    </TabsContent>
                    <TabsContent value="2">
                        <div className='w-full'>
                            <Chart2 />
                        </div>
                    </TabsContent>
                    <TabsContent value="3">
                        <div className='w-full'>
                            <Chart2 />
                        </div>
                    </TabsContent>
                    <TabsContent value="4">
                        <div className='w-full'>
                            <Chart2 />
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
            <div className=' mt-5 flex justify-start gap-5 pb-10'>
                <div className=' bg-card p-4 rounded-lg shadow-lg border'>
                    <div className=' w-10 h-10 bg-green-200 rounded-full flex justify-center items-center'> 
                        <SlWallet size={20} className=' text-green-500' />
                    </div>
                    <div>
                        <p className=' text-card-foreground text-lg '>ມູນຄ່າຍອດຂາຍທັງໝົດ</p>
                        <p className=' text-card-foreground text-xl font-bold'>35,000,000 ກີບ </p>
                    </div>
                </div>
                <div className=' bg-card p-4 rounded-lg shadow-lg border'>
                    <div className=' w-10 h-10 bg-blue-200 rounded-full flex justify-center items-center'> 
                        <SlWallet size={20} className=' text-blue-500' />
                    </div>
                    <div>
                        <p className=' text-card-foreground text-lg '>ມູນຄ່າຍອດສ້ອມແປງທັງໝົດ</p>
                        <p className=' text-card-foreground text-xl font-bold'>10,000,000 ກີບ </p>
                    </div>
                </div>
                <div className=' bg-card p-4 rounded-lg shadow-lg border'>
                    <div className=' w-10 h-10 bg-sky-200 rounded-full flex justify-center items-center'> 
                        <SlWallet size={20} className=' text-sky-500' />
                    </div>
                    <div>
                        <p className=' text-card-foreground text-lg '>ມູນຄ່າຍອດຂາຍອາໄຫຼ່ທັງໝົດ</p>
                        <p className=' text-card-foreground text-xl font-bold'>15,000,000 ກີບ </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OnDealerReport