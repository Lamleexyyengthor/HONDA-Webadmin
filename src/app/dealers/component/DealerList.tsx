"use client"
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import Link from "next/link";
import { useTranslation } from "react-i18next"
import { FaRegEye } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { Edit } from "./Edit";
import { FaRecycle } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";


export  function DealerList({ data = [], onDelete }: any) {
    const { t } = useTranslation();
  
    const handleDelete = (username: string) => {
      if (!onDelete) return;
      onDelete(username);
    };
  
    return (
      <Table className=" rounded-lg overflow-hidden">
        <TableHeader>
          <TableRow className=" bg-my-active hover:bg-my-active ">
            <TableHead className="text-white text-center">{"ຊື່ສາຂາ"}</TableHead>
            <TableHead className="text-white text-center">{t("table.address")}</TableHead>
            <TableHead className="text-white text-center">{t("table.phone")}</TableHead>
            <TableHead className="text-white text-center">{"ພາກ"}</TableHead>
            <TableHead className="text-white text-center">{t("table.username")}</TableHead>
            <TableHead className="text-white text-center">{t("table.password")}</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item: any) => (
            <TableRow key={item.username}>
              <TableCell className="font-medium py-2 text-center">{item.name}</TableCell>
              <TableCell className=" text-center">{item.address}</TableCell>
              <TableCell className=" text-center">{item.phone}</TableCell>
              <TableCell className=" text-center">{item.area}</TableCell>
              <TableCell className=" text-center">{item.username}</TableCell>
              <TableCell className=" text-center">{item.password}</TableCell>
              <TableCell className=" text-center">
                <div className="flex justify-center items-center gap-3">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link href={"/dealers/detail?name=" + item.name}>
                        <FaRegEye size={20} className=" text-blue-500 " />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{t('table.eye')}</p>
                    </TooltipContent>
                  </Tooltip>
                  <Edit data={item} />
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div onClick={() => handleDelete(item.username)}>
                        <MdDelete size={20} className=" text-red-500 " />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{t('table.del')}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }
  

