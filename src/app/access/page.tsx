"use client"
import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslation } from "react-i18next"
import ManageAccessRights from './component/ManageAccessRights';
import ManageUser from './component/ManageUser';

const page = () => {
    const { t } = useTranslation();
    return (
        <section suppressHydrationWarning>
            <div className="mt-5 flex w-full flex-col gap-6">
                <Tabs defaultValue="1" className='w-full '>
                    <TabsList className=' bg-gray-200 dark:bg-primary'>
                        <TabsTrigger value="1" className=' '>{t('access.tab1')}</TabsTrigger>
                        <TabsTrigger value="2">{t('access.tab2')}</TabsTrigger>
                    </TabsList>
                    <TabsContent value="1" className='w-full'>
                        <div className='bg-card p-4 rounded-lg'>
                            <ManageAccessRights />
                        </div>
                    </TabsContent>
                    <TabsContent value="2">
                        <div className='bg-card p-4 rounded-lg'>
                            <ManageUser />
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    )
}

export default page