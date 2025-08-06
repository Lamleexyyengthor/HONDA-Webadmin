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
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog";
export default function Sidebar() {
    const pathname = usePathname();
    const route = useRouter()
    const { t } = useTranslation();

    const menuItems = [
        {
            icon: <AiFillHome className="w-5 h-5" />,
            label: t('sidebar.home'),
            href: "/dashboard",
        },
        {
            icon: <FaUserGroup className="w-5 h-5" />,
            label: t('sidebar.manageAgents'),
            href: "/dealers",
        },
        {
            icon: <FaUsersGear className="w-5 h-5" />,
            label: t('sidebar.accessRights'),
            href: "/access",
        },
        {
            icon: <IoChatbox className="w-5 h-5" />,
            label: t('sidebar.messageManagement'),
            href: "/message",
        },
        {
            icon: <FaUsers className="w-5 h-5" />,
            label: t('sidebar.customerTypes'),
            href: "/customer-type",
        },
        {
            icon: <FaChartPie className="w-5 h-5" />,
            label: t('sidebar.reports'),
            href: "/reports",
        },
    ];

    return (
        <div className="h-screen  border-2 shadow-lg relative">
            <div className="pt-10 flex justify-center items-center">
                <Image alt="logo" src={"/logo/Honda_Logo.svg"} width={90} height={90} />
            </div>
            <div className="mt-6 text-foreground px-3 ">
                {menuItems.map((item, index) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link href={item.href} key={index}
                            className={`mb-1 flex items-center space-x-2 p-3 rounded-2xl cursor-pointer transition font-medium ${isActive
                                ? "bg-sidebar-ring text-sidebar-accent shadow-lg"
                                : "dark:hover:bg-background hover:bg-primary hover:text-foreground"
                                }`}>

                            {item.icon}
                            <span suppressHydrationWarning>{item.label}</span>
                        </Link>
                    );
                })}

            </div>
            <div className="w-full absolute bottom-0">
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <div className="w-full flex justify-center items-center gap-3 p-3 bg-red-500">
                            <IoLogOut className="w-5 h-5" />
                            <span>{t('sidebar.logout')}</span>
                        </div>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>ທ່ານຕ້ອງການອອກຈາກລະບົບແທ້ບໍ?</AlertDialogTitle>
                            <AlertDialogDescription>
                               ກົດຕົກລົງເພື່ອອອກຈາກລະບົບ <br/>
                               ກົດຍົກເລີກເພື່ອຍົກເລີກ
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>ຍົກເລີກ</AlertDialogCancel>
                            <AlertDialogAction className=" bg-red-500 text-white" onClick={()=>route.push("/login")}>ອອກຈາກລະບົບ</AlertDialogAction>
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
