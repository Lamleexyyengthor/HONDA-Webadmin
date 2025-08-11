import React from 'react'
import { useTranslation } from 'react-i18next'
import { FaUsers } from 'react-icons/fa6'
import { FaUserClock } from "react-icons/fa";
import { GiTakeMyMoney } from "react-icons/gi";
import { FaCar } from "react-icons/fa6";
import { MdAdminPanelSettings } from "react-icons/md";
import { GiAutoRepair } from "react-icons/gi";
import { FaMessage } from "react-icons/fa6";
const ShowItem = () => {
    const { t } = useTranslation()
    const data = [
        {
            icon: <FaUsers size={50} className=" text-teal-500" />,
            // label: t('dashboard.user'),
            label:"ຕົວແທນພາກກາງ",
            data: 70
        },
        {
            icon: <FaUserClock size={50} className=" text-yellow-500" />,
            // label: t('dashboard.userNew'),
            label:"ຕົວແທນພາກເໜືອ",
            data: 120
        },
        {
            icon: <GiTakeMyMoney size={50} className=" text-green-500" />,
            // label: t('dashboard.oreder'),
            label:"ຕົວແທນພາກໃຕ້",
            data: 55
        },

    ]
    return (
        <div className=' w-full grid grid-cols-4 gap-5'>
            {data.map((item, index) => (
                <div key={index} className='w-full py-4 flex justify-center items-center gap-3 bg-card text-card-foreground shadow-lg rounded-lg'>
                    <div>
                        {item.icon}
                    </div>
                    <div>
                        <p className='text-card-foreground font-medium text-lg'>{item.label}</p>
                        <p className='text-card-foreground font-black text-2xl'>{item.data}</p>

                    </div>
                </div>
            ))}
        </div>
    )
}

export default ShowItem