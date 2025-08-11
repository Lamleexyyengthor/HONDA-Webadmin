"use client"
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation'
import React, { Suspense } from 'react'
import { useTranslation } from 'react-i18next';
import { VehicleList } from './VehicleList';
import ImportFileVehicle from './ImportFileVehicle';
import { RiFileExcel2Line } from 'react-icons/ri';
import { IoAdd, IoFileTrayOutline } from 'react-icons/io5';
import DealerData from '@/locales/reportDL.json'
const VehicleDetail = () => {
    const route = useRouter();
    const searchParams = useSearchParams();;
    const data = searchParams.get('name');
    console.log(data)
    const { t } = useTranslation()
    const [btnSelected, setBtnSelected] = React.useState<number>(1);
    const [vehicles, setVehicle] = React.useState<any[]>([]);

    React.useEffect(() => {
        const vehicles: any = DealerData.find((x) =>
            x.name === data
        );
        if (vehicles) {
            setVehicle(vehicles?.vehicles)

        }
        setBtnSelected(1)
    }, [])

    // React.useEffect(() => {
    //     console.log(searchVehicle())
    // }, [key])
    // function searchVehicle() {
    //     if (key !== "") {
    //         const lowerKeyword = key.toLowerCase();

    //         return vehicles.filter((x: any) =>
    //             x.title.toLowerCase().includes(lowerKeyword) ||
    //             x.engine_number.toLowerCase().includes(lowerKeyword) ||
    //             x.chassis_number.toString().toLowerCase().includes(lowerKeyword) ||
    //             x.car_type.toString().toLowerCase().includes(lowerKeyword) ||
    //             x.import_date.toString().toLowerCase().includes(lowerKeyword) ||
    //             x.istatus.toString().toLowerCase().includes(lowerKeyword)
    //         );
    //     } else {
    //         return vehicles
    //     }
    // }
    function getData1() {
        return vehicles.filter(x =>
            x?.status.toLowerCase().includes("ລົດໃນສາງ")
        );
    }
    function getData2() {
        return vehicles.filter(x =>
            x?.status.toLowerCase().includes("ລົດເຂົ້າໃຫ່ມ")
        );
    }
    function getData3() {
        return vehicles.filter(x =>
            x?.status.toLowerCase().includes("ລົດທີ່ຂາຍອອກ")
        );
    }
    return (
        <section suppressHydrationWarning className=' px-10'>
            <span onClick={() => route.back()} className=' text-foreground text-sm underline cursor-pointer'>Dealer</span>
            {" > "}<span onClick={() => route.push("/dealers/detail?name=" + data)} className=' text-foreground text-sm cursor-pointer'>{data}</span>
            <div className=' flex justify-between items-end'>
                <div className='w-2/3 mt-5 grid grid-cols-5 gap-3'>
                    <div onClick={() => setBtnSelected(1)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 1 ? ' bg-my-active text-white shadow-lg' : 'bg-gray-200 opacity-50'} `}>{t('dealer.btn1')}</div>
                    <div onClick={() => setBtnSelected(2)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 2 ? ' bg-my-active text-white shadow-lg' : 'bg-gray-200 opacity-50'} `}>{t('dealer.btn2')}</div>
                    <div onClick={() => setBtnSelected(3)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 3 ? ' bg-my-active text-white shadow-lg' : 'bg-gray-200 opacity-50'} `}>{t('dealer.btn3')}</div>
                    <div onClick={() => setBtnSelected(4)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 4 ? ' bg-my-active text-white shadow-lg' : 'bg-gray-200 opacity-50'} `}>{t('dealer.btn4')}</div>
                    <div onClick={() => setBtnSelected(5)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 5 ? ' bg-my-active text-white shadow-lg' : 'bg-gray-200 opacity-50'} `}>{t('dealer.btn5')}</div>
                </div>
                <div className=''>
                    <div className=' flex justify-start gap-3'>
                        <Button className='cursor-pointer bg-blue-500 text-white'><IoAdd /> import</Button>

                        <Button className='cursor-pointer bg-green-500 text-white'><RiFileExcel2Line /> export</Button>
                    </div>
                </div>
            </div>
            <div className='mt-5 bg-card p-4 rounded-lg shadow-lg overflow-hidden'>
                {
                    vehicles.length > 0 && btnSelected === 1 && <VehicleList data={vehicles} />
                }
                {
                    btnSelected === 2 && <VehicleList data={getData1()} />
                }
                {
                    btnSelected === 3 && <VehicleList data={getData2()} />
                }
                {
                    btnSelected === 4 && <VehicleList data={getData3()} />
                }
                {
                    btnSelected === 5 && <div className=' w-40 mx-auto flex flex-col justify-center items-center'>
                        <IoFileTrayOutline size={30} className=' block text-my-active' />
                        <p className='text-center'>ບໍ່ມີລາຍການ</p>
                    </div>
                }

            </div>
        </section>
    )
}

export default VehicleDetail


