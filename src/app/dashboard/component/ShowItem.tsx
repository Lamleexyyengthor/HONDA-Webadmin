import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaUsers } from 'react-icons/fa6'
import { FaUserClock } from "react-icons/fa";
import { GiTakeMyMoney } from "react-icons/gi";
import { FaCar } from "react-icons/fa6";
import { MdAdminPanelSettings } from "react-icons/md";
import { GiAutoRepair } from "react-icons/gi";
import { FaMessage } from "react-icons/fa6";
import { LuUsers } from "react-icons/lu";
import { SlGraph } from "react-icons/sl";
import { CiCircleList } from "react-icons/ci";
import { CiBookmark } from "react-icons/ci";
import { BsGraphUpArrow } from "react-icons/bs";
import { FiLayers } from "react-icons/fi";
import { IoChatbubblesOutline } from "react-icons/io5";
const ShowItem = () => {
    const { t } = useTranslation()
    const data = [
        {
            icon: <LuUsers size={30} className=" text-my-active " />,
            // label: t('dashboard.user'),
            label: "ລາຍງານຕົວແທນ",
            data: 70
        },
        {
            icon: <SlGraph size={30} className=" text-my-active " />,
            // label: t('dashboard.userNew'),
            label: "ລາຍງານການຕະຫຼາດ",
            data: 120
        },
        {
            icon: <CiCircleList size={30} className=" text-my-active " />,
            // label: t('dashboard.oreder'),
            label: "ລາຍງານການຂາຍ",
            data: 55
        },
        {
            icon: <CiCircleList size={30} className=" text-my-active " />,
            // label: t('dashboard.car'),
            label: "ລາຍງານການສັ່ງຊື້ແລະການຈັດສົ່ງ",
            data: 600
        },
        {
            icon: <CiBookmark size={30} className=" text-my-active " />,
            // label: t('dashboard.admin'),
            label: "ລາຍງານປະເພດລູກຄ້າ",
            data: 5
        },
        {
            icon: <BsGraphUpArrow size={30} className=" text-my-active" />,
            // label: t('dashboard.repair'),
            label: "ລາຍງານລາຍຮັບທັງໝົດ",
            data: 150000000
        },
        {
            icon: <FiLayers size={30} className=" text-my-active" />,
            // label: t('dashboard.repair'),
            label: "ລາຍງານການສ້ອມແປງ",
            data: 150
        },
        {
            icon: <IoChatbubblesOutline size={30} className=" text-my-active" />,
            // label: t('dashboard.message'),
            label: "ລາຍງານການສົ່ງຄວາມ",
            data: 120
        },
    ]
    return (
        <div className=' w-full grid grid-cols-4 gap-5 '>
            {data.map((item, index) => (
                <div key={index} className='w-full ps-10 py-4 flex justify-start items-center bg-card text-card-foreground gap-3 shadow-lg shadow-my-bg2 rounded-lg border-1 border-my-bg2 hover:border-my-active ease-in-out duration-500'>
                    <div className='w-[20%] '>
                        <div className=' inline-block bg-my-bg2 p-2 rounded-lg'>
                            {item.icon}
                        </div>
                    </div>
                    <div className=' w-[80%]'>
                        <p className=' text-gray-500 text-sm'>{item.label}</p>
                        <p className='text-card-foreground font-bold textlg'>{item.data.toLocaleString()}</p>

                    </div>
                </div>
            ))}
        </div>
    )
}

export default ShowItem