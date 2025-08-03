"use client"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useTranslation } from "react-i18next"
import { MdEdit } from "react-icons/md"

import { toast } from "sonner"
export function Edit({ data }: any) {
    const { t } = useTranslation();
    return (
        <Dialog >
            <form >
                <DialogTrigger asChild>
                    <MdEdit size={20} className=" text-orange-500 hover:cursor-pointer" />
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{t('dealer.edit')}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="fullname">{t('table.fullname')}</Label>
                            <Input tabIndex={-1} aria-hidden="true" type="text" className='text-foreground bg-background ' defaultValue={data?.fullname} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="address">{t('table.address')}</Label>
                            <Input tabIndex={-1} aria-hidden="true" type="text" className='text-foreground bg-background' defaultValue={data?.address} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="phone">{t('table.phone')}</Label>
                            <Input tabIndex={-1} aria-hidden="true" type="text" className='text-foreground bg-background' defaultValue={data?.phone} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="username">{t('table.username')}</Label>
                            <Input tabIndex={-1} aria-hidden="true" type="text" name="username" defaultValue={data?.username} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="password">{t('table.password')}</Label>
                            <Input type="text" name="password" defaultValue={data?.password} />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">{t('table.cancel')}</Button>
                        </DialogClose>
                        <DialogClose asChild>
                            <Button type="submit" onClick={() => {
                                toast(t('table.success'), {
                                    description: 'ແກ້ໄຂ ຕົວແທນສຳເລັດ',
                                })
                                return <DialogClose />
                            }} className="bg-green-500 text-white hover:bg-green-700">{t('table.save')}</Button>
                        </DialogClose>

                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
