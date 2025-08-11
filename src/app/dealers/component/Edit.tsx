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
import { useState } from "react"

export function Edit({ data }: any) {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: data?.name || "",
        address: data?.address || "",
        phone: data?.phone || "",
        area: data?.area || "",
        username: data?.username || "",
        password: data?.password || "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        const dealers: any[] = JSON.parse(localStorage.getItem("dealers") || "[]");
        const updatedDealers = dealers.map((dealer: any) =>
            dealer.username === formData.username ? { ...dealer, ...formData } : dealer
        );
        localStorage.setItem("dealers", JSON.stringify(updatedDealers));
        window.location.reload();
    };

    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <MdEdit size={20} className=" text-orange-500 hover:cursor-pointer" />
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{t('dealer.edit')}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="fullname">ຊື່ສາຂາ</Label>
                            <Input tabIndex={-1} name="fullname" type="text" className='text-foreground bg-background'
                                value={formData.name} onChange={handleChange} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="address">{t('table.address')}</Label>
                            <Input tabIndex={-1} name="address" type="text" className='text-foreground bg-background'
                                value={formData.address} onChange={handleChange} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="phone">{t('table.phone')}</Label>
                            <Input tabIndex={-1} name="phone" type="text" className='text-foreground bg-background'
                                value={formData.phone} onChange={handleChange} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="phone">ພາກ</Label>
                            <Input tabIndex={-1} name="area" type="text" className='text-foreground bg-background'
                                value={formData.area} onChange={handleChange} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="username">{t('table.username')}</Label>
                            <Input tabIndex={-1} type="text" name="username"
                                value={formData.username} onChange={handleChange} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="password">{t('table.password')}</Label>
                            <Input tabIndex={-1} type="text" name="password"
                                value={formData.password} onChange={handleChange} />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">{t('table.cancel')}</Button>
                        </DialogClose>
                        <DialogClose asChild>
                            <Button onClick={handleUpdate} className="bg-green-500 text-white hover:bg-green-700">{t('table.save')}</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
