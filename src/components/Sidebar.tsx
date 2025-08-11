"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AiFillHome } from "react-icons/ai";
import { FaUsers } from "react-icons/fa6";
import { IoLogOut } from "react-icons/io5";
import { FaUsersGear } from "react-icons/fa6";
import { FaUserGroup } from "react-icons/fa6";
import { IoChatbox } from "react-icons/io5";
import { FaChartPie } from "react-icons/fa";
import { FaRegUserCircle } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { Button } from "./ui/button";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { FiHome } from "react-icons/fi";
import { FiUsers } from "react-icons/fi";
import { IoIosNotificationsOutline } from "react-icons/io";
import { RiUserSettingsLine } from "react-icons/ri";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
export default function Sidebar() {
    const pathname = usePathname();
    const route = useRouter()
    const { t } = useTranslation();
    const [toggle, setToggle] = React.useState("")
    const menuItems = [
        {
            icon: <FiHome size={20} />,
            label: t('sidebar.home'),
            href: "/dashboard",
        },
        {
            icon: <FiUsers size={20} />,
            label: t('sidebar.manageAgents'),
            href: "/dealers",
        },
        // {
        //     icon: <FaUsersGear className="w-5 h-5" />,
        //     label: "ສັ່ງຊື້&ຈັດສົ່ງ",
        //     // href: "/access",
        //     child: [
        //         {
        //             icon: <FaUsersGear className="w-5 h-5" />,
        //             label: "ການສັ່ງຊື້",
        //             href: "/order",
        //         },
        //         {
        //             icon: <FaUsersGear className="w-5 h-5" />,
        //             label: "ການຈັດສົ່ງ",
        //             href: "/sender",
        //         }
        //     ]
        // },
        {
            icon: <IoIosNotificationsOutline size={20} />,
            label: t('sidebar.messageManagement'),
            href: "/message",
        },
        {
            icon: <RiUserSettingsLine size={20}/>,
            label: t('sidebar.accessRights'),
            href: "/access",
        },
        {
            icon: <HiOutlineDocumentReport size={20}/>,
            label: t('sidebar.reports'),
            href: "/reports",
        },

    ];

    return (
        <div className="h-screen bg-my-bg1  border-2 shadow-lg relative">
            <div className="pt-10 flex justify-center items-center">
                <Image alt="logo" src={"/logo/Honda_Logo.svg"} width={90} height={90} />

            </div>
            <p className=" text-gray-500 font-bold text-center">CRM System</p>
            <div className="mt-6 text-foreground px-1 ">
                {menuItems.map((item: any, index) => {
                    const isActive = pathname.startsWith(item.href);
                    // console.log(isActive)
                    return (
                        <Link href={item.href} key={index} onClick={() => setToggle(item.label)}
                            className={`mb-1 flex items-center space-x-2 p-3 rounded-2xl cursor-pointer transition ${isActive
                                ? "border-s-4 border-my-border bg-my-active text-white"
                                : "hover:bg-my-active hover:text-white"
                                }`}>

                            {item.icon}
                            <span suppressHydrationWarning>{item.label}</span>
                        </Link>
                    )
                    // if (item.child?.length > 0) {
                    //     return (
                    //         <div key={index} className={`${toggle === item.href && 'dark:bg-background bg-primary text-foreground'} rounded-lg`} onClick={() => setToggle(item.href)}>
                    //             <div className={`flex justify-between items-center rounded-2xl   ${isActive
                    //                 ? " bg-my-active"
                    //                 : "hover:bg-my-active"
                    //                 }`}>
                    //                 <div className={` flex items-center gap-2 mb-1space-x-2 p-3 cursor-pointer transition `}>
                    //                     {item.icon}
                    //                     <span suppressHydrationWarning>{item.label}</span>

                    //                 </div>
                    //                 {
                    //                     toggle !== item.href ? <IoIosArrowForward /> : <IoIosArrowDown />
                    //                 }
                    //             </div>

                    //             {
                    //                 item.href === toggle &&
                    //                 <div className=" px-2">
                    //                     {
                    //                         item.child.map((x: any) => {
                    //                             return (<Link href={x.href} className={` w-full block ps-4 py-2 border-b rounded-lg
                    //                                 ${pathname === x.href
                    //                                     ? "bg-sidebar-ring text-sidebar-accent shadow-lg"
                    //                                     : "dark:hover:bg-background hover:bg-primary hover:text-foreground"
                    //                                 }`}>{x.label}</Link>)
                    //                         })
                    //                     }
                    //                 </div>
                    //             }
                    //         </div>
                    //     )
                    // } else {
                    //     return (
                    //         <Link href={item.href} key={index} onClick={() => setToggle(item.label)}
                    //             className={`mb-1 flex items-center space-x-2 p-3 rounded-2xl cursor-pointer transition ${isActive
                    //                 ? ""
                    //                 : "hover:bg-my-active"
                    //                 }`}>

                    //             {item.icon}
                    //             <span suppressHydrationWarning>{item.label}</span>
                    //         </Link>
                    //     );
                    // }

                })}

            </div>
            <div className="w-full absolute bottom-0 p-2">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button className="w-full flex justify-center items-center gap-3 py-3 bg-accent">
                            <IoLogOut className="w-5 h-5" />
                            <span>{t('sidebar.logout')}</span>
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>ທ່ານຕ້ອງການອອກຈາກລະບົບແທ້ບໍ?</AlertDialogTitle>
                            <AlertDialogDescription>
                                ກົດຕົກລົງເພື່ອອອກຈາກລະບົບ <br />
                                ກົດຍົກເລີກເພື່ອຍົກເລີກ
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>ຍົກເລີກ</AlertDialogCancel>
                            <AlertDialogAction className=" bg-red-500 hover:bg-red-900 text-white" onClick={() => route.push("/login")}>ອອກຈາກລະບົບ</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

            </div>
        </div>
    );
}

const LogOut = () => {
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="outline">Show Dialog</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your
                        account and remove your data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
