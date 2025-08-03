"use client"
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useRouter, useSearchParams } from 'next/navigation'
import React, { Suspense } from 'react'
import { useTranslation } from 'react-i18next';
import { VehicleList } from './VehicleList';
const VehicleDetail = () => {
    const route = useRouter();
    const searchParams = useSearchParams();;
    const data = searchParams.get('data');
    const dealer = JSON.parse(data ?? "{}");
    const { t } = useTranslation()
    const [key, setKey] = React.useState<string>("");
    const [currentVehicle, setCurrentVechicle] = React.useState<string>("");

    function getData1() {
        return vehecles.filter(x =>
            x.status.toLowerCase().includes("ລົດໃນສາງ")
        );
    }
    function getData2() {
        return vehecles.filter(x =>
            x.status.toLowerCase().includes("ລົດເຂົ້າໃຫ່ມ")
        );
    }
    function getData3() {
        return vehecles.filter(x =>
            x.status.toLowerCase().includes("ລົດທີ່ຂາຍອອກ")
        );
    }
    return (
        <section suppressHydrationWarning>
            <span onClick={() => route.back()} className=' text-foreground text-sm underline cursor-pointer'>Dealer</span>
            {" > "}
            <span className=' text-foreground text-sm'>{dealer.fullname}</span>
            <div className='mt-5 flex justify-items-end items-center gap-3'>
                <Input type="text" value={key} onChange={(e) => setKey(e.target.value)} className=' bg-background' placeholder={t('search')} />
                <Button className='text-white bg-red-500 hover:bg-red-700'>Import</Button>
                <Button className=' text-white bg-green-500 hover:bg-green-700 '>Export</Button>
            </div>
            <div className="mt-5 flex w-full flex-col gap-6">
                <Tabs defaultValue="1" className='w-full '>
                    <TabsList className=' bg-gray-200 dark:bg-primary'>
                        <TabsTrigger value="1" className=' '>{t('dealer.btn1')}</TabsTrigger>
                        <TabsTrigger value="2">{t('dealer.btn2')}</TabsTrigger>
                        <TabsTrigger value="3">{t('dealer.btn3')}</TabsTrigger>
                        <TabsTrigger value="4">{t('dealer.btn4')}</TabsTrigger>
                        <TabsTrigger value="5">{t('dealer.btn5')}</TabsTrigger>
                    </TabsList>
                    <TabsContent value="1" className='w-full'>
                        <div className='bg-card p-4 rounded-lg'>
                            <VehicleList data={vehecles} />
                        </div>
                    </TabsContent>
                    <TabsContent value="2">
                        <div className='bg-card p-4 rounded-lg'>
                            <VehicleList data={getData1()} />
                        </div>
                    </TabsContent>
                    <TabsContent value="3">
                        <div className='bg-card p-4 rounded-lg'>
                            <VehicleList data={getData2()} />
                        </div>
                    </TabsContent>
                    <TabsContent value="4">
                        <div className='bg-card p-4 rounded-lg'>
                            <VehicleList data={getData3()} />
                        </div>
                    </TabsContent>
                    <TabsContent value="5">
                        ດ່າ່ເາຫ່ເ
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    )
}

export default VehicleDetail


const vehecles = [
    {
        "import_date": "23/03/2025",
        "title": "Wave 125i",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "4177099",
        "chassis_number": "7716656",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "12/02/2025",
        "title": "Wave 125i",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9511819",
        "chassis_number": "1481861",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "23/08/2024",
        "title": "CBR500R",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9916727",
        "chassis_number": "2419141",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "19/11/2024",
        "title": "ADV 160",
        "color": "ດຳ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7627927",
        "chassis_number": "8573614",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "16/11/2024",
        "title": "Super Cub",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8583726",
        "chassis_number": "5627528",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "13/05/2025",
        "title": "CB500X",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "4167693",
        "chassis_number": "6409921",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "04/04/2025",
        "title": "ADV 160",
        "color": "ດຳ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2120002",
        "chassis_number": "3960077",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "06/10/2024",
        "title": "MSX125",
        "color": "ດຳ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2778517",
        "chassis_number": "5508192",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "28/12/2024",
        "title": "Rebel 300",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5340004",
        "chassis_number": "3705281",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "19/03/2025",
        "title": "PCX 160",
        "color": "ດຳ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "4026764",
        "chassis_number": "5878901",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "03/07/2025",
        "title": "Click 160",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9147363",
        "chassis_number": "4901159",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "10/04/2025",
        "title": "ADV 160",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3248889",
        "chassis_number": "4744348",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "29/03/2025",
        "title": "Wave 110i",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3019995",
        "chassis_number": "3692453",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "09/09/2024",
        "title": "CB650R",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5186029",
        "chassis_number": "2581350",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "08/10/2024",
        "title": "ADV 160",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3844559",
        "chassis_number": "1895832",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "25/05/2025",
        "title": "CB150R",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8932882",
        "chassis_number": "5031885",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "12/12/2024",
        "title": "Rebel 500",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5407542",
        "chassis_number": "3496101",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "30/12/2024",
        "title": "Rebel 500",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6333343",
        "chassis_number": "2540816",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "19/06/2025",
        "title": "CRF300L",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3541618",
        "chassis_number": "3758272",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "06/03/2025",
        "title": "Wave 110i",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1484423",
        "chassis_number": "8385085",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "20/02/2025",
        "title": "CBR500R",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8521067",
        "chassis_number": "8576797",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "02/04/2025",
        "title": "CB650R",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6523753",
        "chassis_number": "9724484",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "08/07/2025",
        "title": "CB650R",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8485698",
        "chassis_number": "7197662",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "13/09/2024",
        "title": "CRF300 Rally",
        "color": "ດຳ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9429575",
        "chassis_number": "7670713",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "05/09/2024",
        "title": "Click 125i",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8345887",
        "chassis_number": "5676268",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "18/02/2025",
        "title": "PCX 160",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3236350",
        "chassis_number": "2347315",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "24/06/2025",
        "title": "CB650R",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3256491",
        "chassis_number": "8828305",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "06/09/2024",
        "title": "MSX125",
        "color": "ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7397130",
        "chassis_number": "8929369",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "15/10/2024",
        "title": "Wave 125i",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1010643",
        "chassis_number": "6460232",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "16/07/2025",
        "title": "Click 125i",
        "color": "ດຳ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9525490",
        "chassis_number": "9196816",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "15/04/2025",
        "title": "ADV 160",
        "color": "ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2017565",
        "chassis_number": "8851155",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "09/09/2024",
        "title": "Super Cub",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9614482",
        "chassis_number": "8300591",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "06/02/2025",
        "title": "Wave 125i",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7205630",
        "chassis_number": "8033710",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "11/01/2025",
        "title": "ADV 160",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9186456",
        "chassis_number": "8106978",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "28/06/2025",
        "title": "CBR150R",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7692613",
        "chassis_number": "9666713",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "23/11/2024",
        "title": "CB650R",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3338157",
        "chassis_number": "9590713",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "22/07/2025",
        "title": "CB500X",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2898232",
        "chassis_number": "9633473",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "11/02/2025",
        "title": "PCX 160",
        "color": "ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5928758",
        "chassis_number": "1821670",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "12/11/2024",
        "title": "CB500X",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6713025",
        "chassis_number": "5536392",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "05/07/2025",
        "title": "CRF300 Rally",
        "color": "ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2807852",
        "chassis_number": "4114437",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "17/01/2025",
        "title": "CB650R",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1775768",
        "chassis_number": "9596961",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "23/06/2025",
        "title": "PCX 160",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9262072",
        "chassis_number": "3978359",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "05/10/2024",
        "title": "CRF300L",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5765469",
        "chassis_number": "8895784",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "12/03/2025",
        "title": "Scoopy",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9523431",
        "chassis_number": "1998452",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "01/11/2024",
        "title": "Wave 125i",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7014142",
        "chassis_number": "2769440",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "03/09/2024",
        "title": "Forza 350",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "4360892",
        "chassis_number": "1479983",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "21/07/2025",
        "title": "Wave 110i",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1511818",
        "chassis_number": "3776005",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "17/08/2024",
        "title": "Forza 350",
        "color": "ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7505733",
        "chassis_number": "8566427",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "26/07/2025",
        "title": "Forza 350",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2562210",
        "chassis_number": "2339827",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "27/07/2025",
        "title": "Click 125i",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6242011",
        "chassis_number": "2121416",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "25/01/2025",
        "title": "Dream",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6909657",
        "chassis_number": "4658990",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "31/03/2025",
        "title": "PCX 160",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3137069",
        "chassis_number": "1238880",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "31/03/2025",
        "title": "Super Cub",
        "color": "ດຳ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9143255",
        "chassis_number": "5870186",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "22/05/2025",
        "title": "PCX 160",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "4956267",
        "chassis_number": "4720637",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "25/04/2025",
        "title": "MSX125",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1802395",
        "chassis_number": "5998856",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "15/07/2025",
        "title": "CRF300 Rally",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5325353",
        "chassis_number": "6226503",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "08/08/2024",
        "title": "Forza 350",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "4153611",
        "chassis_number": "3381254",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "04/07/2025",
        "title": "Dream",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7525967",
        "chassis_number": "3276354",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "07/08/2024",
        "title": "CBR500R",
        "color": "ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6939600",
        "chassis_number": "3611667",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "16/06/2025",
        "title": "Rebel 500",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3722248",
        "chassis_number": "3506799",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "24/08/2024",
        "title": "Scoopy",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7749796",
        "chassis_number": "8447691",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "15/09/2024",
        "title": "Forza 350",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7488217",
        "chassis_number": "1181669",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "25/05/2025",
        "title": "Forza 350",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8594653",
        "chassis_number": "2526126",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "10/02/2025",
        "title": "CB500X",
        "color": "ດຳ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6975291",
        "chassis_number": "8866601",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "25/03/2025",
        "title": "Wave 125i",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2520683",
        "chassis_number": "1718322",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "02/12/2024",
        "title": "CB650R",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1669648",
        "chassis_number": "2940877",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "11/08/2024",
        "title": "PCX 160",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8640100",
        "chassis_number": "7464461",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "18/12/2024",
        "title": "Dream",
        "color": "ດຳ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2733982",
        "chassis_number": "3335547",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "05/11/2024",
        "title": "Super Cub",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1701631",
        "chassis_number": "4587532",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "01/08/2025",
        "title": "CBR150R",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6871225",
        "chassis_number": "8680217",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "13/02/2025",
        "title": "Rebel 300",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6047748",
        "chassis_number": "8899660",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "08/09/2024",
        "title": "Dream",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5769161",
        "chassis_number": "4887722",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "28/09/2024",
        "title": "Super Cub",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8237637",
        "chassis_number": "8360620",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "30/04/2025",
        "title": "Click 160",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6560800",
        "chassis_number": "7249833",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "07/01/2025",
        "title": "Click 125i",
        "color": "ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3117261",
        "chassis_number": "9010041",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "05/08/2024",
        "title": "ADV 160",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5324983",
        "chassis_number": "9013376",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "14/12/2024",
        "title": "Dream",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8228210",
        "chassis_number": "3417557",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "25/02/2025",
        "title": "Rebel 500",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3706203",
        "chassis_number": "3968226",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "11/12/2024",
        "title": "CRF300L",
        "color": "ດຳ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1515841",
        "chassis_number": "1467432",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "09/03/2025",
        "title": "CRF300L",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8229646",
        "chassis_number": "2696165",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "16/01/2025",
        "title": "Forza 350",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "1127485",
        "chassis_number": "2350776",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "04/01/2025",
        "title": "ADV 160",
        "color": "ສົ້ມ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8957054",
        "chassis_number": "3109506",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "20/04/2025",
        "title": "Wave 125i",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3300381",
        "chassis_number": "6724999",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "11/10/2024",
        "title": "Wave 110i",
        "color": "ຂຽວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2766991",
        "chassis_number": "6574539",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "11/06/2025",
        "title": "Click 160",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "2888974",
        "chassis_number": "9597103",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "13/02/2025",
        "title": "CB650R",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "4958787",
        "chassis_number": "5762919",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "18/01/2025",
        "title": "CB150R",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9557121",
        "chassis_number": "4314092",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "16/07/2025",
        "title": "Wave 110i",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9039623",
        "chassis_number": "9067371",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "03/10/2024",
        "title": "Wave 125i",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7192141",
        "chassis_number": "5007229",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "05/06/2025",
        "title": "CBR150R",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9746349",
        "chassis_number": "8656593",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "04/05/2025",
        "title": "Rebel 500",
        "color": "ດຳ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8168730",
        "chassis_number": "5839202",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "27/07/2025",
        "title": "CB650R",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9407659",
        "chassis_number": "8627452",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "11/11/2024",
        "title": "CBR500R",
        "color": "ຂາວ",
        "car_type": "ລົກຈັກ",
        "engine_number": "7435464",
        "chassis_number": "2520901",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "27/02/2025",
        "title": "CB150R",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "3458154",
        "chassis_number": "6114882",
        "status": "ລົດທີ່ຂາຍອອກ"
    },
    {
        "import_date": "16/04/2025",
        "title": "CB500X",
        "color": "ເຫຼືອງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8810847",
        "chassis_number": "8122466",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "19/03/2025",
        "title": "CB150R",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5024232",
        "chassis_number": "9086916",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "15/05/2025",
        "title": "Forza 350",
        "color": "ນ້ຳເງິນ",
        "car_type": "ລົກຈັກ",
        "engine_number": "6237937",
        "chassis_number": "7721469",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "10/10/2024",
        "title": "Dream",
        "color": "ຂາວ-ແດງ",
        "car_type": "ລົກຈັກ",
        "engine_number": "8292149",
        "chassis_number": "3129493",
        "status": "ລົດໃນສາງ"
    },
    {
        "import_date": "13/06/2025",
        "title": "Wave 125i",
        "color": "ຟ້າ",
        "car_type": "ລົກຈັກ",
        "engine_number": "9830026",
        "chassis_number": "5019317",
        "status": "ລົດເຂົ້າໃຫ່ມ"
    },
    {
        "import_date": "25/08/2024",
        "title": "CB150R",
        "color": "ດຳ",
        "car_type": "ລົກຈັກ",
        "engine_number": "5298097",
        "chassis_number": "4922527",
        "status": "ລົດໃນສາງ"
    }
]
