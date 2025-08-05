"use client"
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation'
import React, { Suspense } from 'react'
import { useTranslation } from 'react-i18next';
import { VehicleList } from './VehicleList';
import ImportFileVehicle from './ImportFileVehicle';
const VehicleDetail = () => {
    const route = useRouter();
    const searchParams = useSearchParams();;
    const data = searchParams.get('data');
    const dealer = JSON.parse(data ?? "{}");
    const { t } = useTranslation()
    const [btnSelected, setBtnSelected] = React.useState<number>(1);
    const [vehicles, setVehicle] = React.useState<any[]>([]);

    React.useEffect(() => {
        const x = localStorage.getItem("vehicles");
        if (x) {
            setVehicle(JSON.parse(x))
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
            x.status.toLowerCase().includes("ລົດໃນສາງ")
        );
    }
    function getData2() {
        return vehicles.filter(x =>
            x.status.toLowerCase().includes("ລົດເຂົ້າໃຫ່ມ")
        );
    }
    function getData3() {
        return vehicles.filter(x =>
            x.status.toLowerCase().includes("ລົດທີ່ຂາຍອອກ")
        );
    }
    return (
        <section suppressHydrationWarning>
            <span onClick={() => route.back()} className=' text-foreground text-sm underline cursor-pointer'>Dealer</span>
            {" > "}
            <span className=' text-foreground text-sm'>{dealer.fullname}</span>
            <div className='mt-5 flex justify-items-end items-center gap-3'>
                {/* <Input type="text" value={key} onChange={(e) => setKey(e.target.value)} className=' bg-background' placeholder={t('search')} /> */}
                <ImportFileVehicle />
                <Button className=' text-white bg-green-500 hover:bg-green-700 '>Export</Button>
            </div>
            <div className=' mt-5 w-full grid grid-cols-5 gap-3'>
                <div onClick={() => setBtnSelected(1)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 1 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>{t('dealer.btn1')}</div>
                <div onClick={() => setBtnSelected(2)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 2 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>{t('dealer.btn2')}</div>
                <div onClick={() => setBtnSelected(3)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 3 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>{t('dealer.btn3')}</div>
                <div onClick={() => setBtnSelected(4)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 4 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>{t('dealer.btn4')}</div>
                <div onClick={() => setBtnSelected(5)} className={` w-full text-foreground py-4 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 5 ? ' bg-sidebar-ring text-sidebar-accent shadow-lg' : 'bg-gray-200 dark:bg-primary'} `}>{t('dealer.btn5')}</div>

            </div>
            <div className='mt-5 bg-card p-4 rounded-lg'>
                {
                    btnSelected  === 1 && vehicles && <VehicleList data={vehicles} />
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

            </div>
        </section>
    )
}

export default VehicleDetail


