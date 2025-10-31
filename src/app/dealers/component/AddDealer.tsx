"use client";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { IoAdd } from "react-icons/io5";

export function AddDealer({
  onSave,
  existingDealers,
}: {
  onSave: (dealer: any) => void;
  existingDealers: any[];
}) {
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    area: "",
    username: "",
    password: "",
  });
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // ກວດສອບວ່າມັນຊໍ້າກັນບໍ່
    const duplicate = existingDealers.find(
      (d) => d.username === formData.username || d.name === formData.name
    );
    if (duplicate) {
      setError("ຊື່ສາຂາ ຫຼື Username ຊ້ຳກັນກັບຕົວແທນທີ່ມີຢູ່ແລ້ວ!");
      return;
    }
    onSave(formData);
    setFormData({
      name: "",
      address: "",
      phone: "",
      area: "",
      username: "",
      password: "",
    });
    setError("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-500 text-white flex items-center gap-2">
          <IoAdd /> add
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>ເພີ່ມຕົວແທນໃໝ່</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4">
          {error && <p className="text-red-500 text-center">{error}</p>}
          <div className="grid gap-2">
            <Label htmlFor="name">ຊື່ສາຂາ</Label>
            <Input name="name" value={formData.name} onChange={handleChange} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="address">ທີ່ຢູ່</Label>
            <Input
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">ເບີໂທ</Label>
            <Input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="area">ພາກ</Label>
            <select
              name="area"
              value={formData.area}
              onChange={handleChange}
              className="border rounded-md p-2"
            >
              <option value="">ເລືອກພາກ</option>
              <option value="NCX group">NCX group</option>
              <option value="TR1">TR1</option>
              <option value="TR2">TR2</option>
              <option value="TR3">TR3</option>
              <option value="TR4">TR4</option>
            </select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="username">Username</Label>
            <Input
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline"onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            className="bg-green-500 text-white hover:bg-green-700"
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}