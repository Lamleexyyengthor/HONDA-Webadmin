"use client"
import React from 'react'
import { CiBellOn } from "react-icons/ci";
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { AiOutlineAlignLeft } from "react-icons/ai";
import { ModeToggle } from './switch-mode';
const Navbar = () => {
    const pathname = usePathname();
    const { t } = useTranslation();
    const [title, setTile] = React.useState<any>();
    React.useEffect(() => {
        const title = menuItems.find(item => item.href === pathname)?.label;
        setTile(title);
    }, [pathname])
    const menuItems = [
        {
            label: t('sidebar.home'),
            href: "/dashboard",
        },
        {
            label: t('sidebar.manageAgents'),
            href: "/dealers",
        },
        {
            label: t('sidebar.accessRights'),
            href: "/access",
        },
        {
            label: t('sidebar.messageManagement'),
            href: "/#",
        },
        {
            label: t('sidebar.customerTypes'),
            href: "/CustomerTypes",
        },
        {
            label: t('sidebar.reports'),
            href: "/reports",
        },
        {
            label: t('navbar.logout'),
            href: "/LogOut",
        },
    ];
    return (
        <div className='w-full h-full border-b-2 ' suppressHydrationWarning>
            <div className='w-full h-full px-4 flex justify-between items-center'>
                <div className=' flex justify-start items-center gap-2'>
                    <AiOutlineAlignLeft size={30} />
                    <span className=' text-foreground'>{title}</span>
                </div>
                <div className=' flex gap-3'>
                    <ModeToggle />
                    <LanguageSwitcher />
                    <div>
                        <CiBellOn size={30} />
                    </div>
                    <div className=' flex justify-center items-center gap-2'>
                        <p className=' w-8 h-8 p-2 rounded-full bg-blue-100 flex justify-center items-center shadow-lg'>a</p>
                        <p className=''>Admin</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar