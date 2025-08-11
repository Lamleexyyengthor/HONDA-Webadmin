"use client"
import React from 'react'
import AdminReport from './component/AdminReport';
import DealerReport from './component/DealerReport';
import * as XLSX from "xlsx";
import { RiFileExcel2Line } from "react-icons/ri";
import { Button } from '@/components/ui/button';
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import data from '@/locales/reportTTL.json'
import dealerData from '@/locales/reportDL.json'
const page = () => {
  const [btnSelected, setBtnSelected] = React.useState<number>(1);

  const exportExcel2 = async () => {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Report");

    // === Merge Cells ===
    sheet.mergeCells("A1:R1");
    const titleCell = sheet.getCell("A1");
    titleCell.value = "Nation Wide 102Ki";
    titleCell.font = { name: "Phetsarath OT", bold: true, size: 16, color: { argb: "000000" } };
    titleCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "ff9933" },
    };

    // === Header Row ===
    const headerRow = sheet.addRow(["No", "Mech", "Dealer name", "Lift", "Type", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Total"]);
    headerRow.eachCell((cell) => {
      cell.font = { name: "Phetsarath OT", bold: true, color: { argb: "FF000000" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "00B0F0" },
      };
    });

    // === Data Rows ===
    // ເປົ້າໝາຍຂາຍລົດ
    sheet.addRow([
      "",
      "",
      "",
      "",
      "ເປົ້າໝາຍຂາຍລົດ",
      data.car_sales.target[4],
      data.car_sales.target[5],
      data.car_sales.target[6],
      data.car_sales.target[7],
      data.car_sales.target[8],
      data.car_sales.target[9],
      data.car_sales.target[10],
      data.car_sales.target[11],
      data.car_sales.target[12],
      data.car_sales.target[1],
      data.car_sales.target[2],
      data.car_sales.target[3],
      data.car_sales.target.tt,
    ]);
    // ຂາຍໄດ້ໂຕຈິງ
    sheet.addRow([
      "",
      "",
      "",
      "",
      "ຂາຍລົດໄດ້ໂຕຈິງ",
      data.car_sales.actual[4],
      data.car_sales.actual[5],
      data.car_sales.actual[6],
      data.car_sales.actual[7],
      data.car_sales.actual[8],
      data.car_sales.actual[9],
      data.car_sales.actual[10],
      data.car_sales.actual[11],
      data.car_sales.actual[12],
      data.car_sales.actual[1],
      data.car_sales.actual[2],
      data.car_sales.actual[3],
      data.car_sales.actual.tt,
    ]);
    // ເປົ້າໝາຍຂາຍອາໄຫຼ່
    sheet.addRow([
      "",
      "",
      "",
      "",
      "ເປົ້າໝາຍຂາຍອາໄຫຼ່",
      data.equipment_sales.target[4],
      data.equipment_sales.target[5],
      data.equipment_sales.target[6],
      data.equipment_sales.target[7],
      data.equipment_sales.target[8],
      data.equipment_sales.target[9],
      data.equipment_sales.target[10],
      data.equipment_sales.target[11],
      data.equipment_sales.target[12],
      data.equipment_sales.target[1],
      data.equipment_sales.target[2],
      data.equipment_sales.target[3],
      data.equipment_sales.target.tt,
    ]);
    // ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ
    sheet.addRow([
      "",
      "",
      "",
      "",
      "ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ",
      data.equipment_sales.actual[4],
      data.equipment_sales.actual[5],
      data.equipment_sales.actual[6],
      data.equipment_sales.actual[7],
      data.equipment_sales.actual[8],
      data.equipment_sales.actual[9],
      data.equipment_sales.actual[10],
      data.equipment_sales.actual[11],
      data.equipment_sales.actual[12],
      data.equipment_sales.actual[1],
      data.equipment_sales.actual[2],
      data.equipment_sales.actual[3],
      data.equipment_sales.actual.tt,
    ]);
    // ເປົ້າໝາຍສ້ອມແປງລົດ
    sheet.addRow([
      "",
      "",
      "",
      "",
      "ເປົ້າໝາຍສ້ອມແປງລົດ",
      data.repair_income.actual[4],
      data.repair_income.actual[5],
      data.repair_income.actual[6],
      data.repair_income.actual[7],
      data.repair_income.actual[8],
      data.repair_income.actual[9],
      data.repair_income.actual[10],
      data.repair_income.actual[11],
      data.repair_income.actual[12],
      data.repair_income.actual[1],
      data.repair_income.actual[2],
      data.repair_income.actual[3],
      data.repair_income.actual.tt,
    ]);
    sheet.addRow([
      "",
      "",
      "",
      "",
      "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
      data.repair_income.actual[4],
      data.repair_income.actual[5],
      data.repair_income.actual[6],
      data.repair_income.actual[7],
      data.repair_income.actual[8],
      data.repair_income.actual[9],
      data.repair_income.actual[10],
      data.repair_income.actual[11],
      data.repair_income.actual[12],
      data.repair_income.actual[1],
      data.repair_income.actual[2],
      data.repair_income.actual[3],
      data.repair_income.actual.tt,
    ]);
    sheet.addRow([
      "",
      "",
      "",
      "",
      "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
      data.repair_income.actual[4],
      data.repair_income.actual[5],
      data.repair_income.actual[6],
      data.repair_income.actual[7],
      data.repair_income.actual[8],
      data.repair_income.actual[9],
      data.repair_income.actual[10],
      data.repair_income.actual[11],
      data.repair_income.actual[12],
      data.repair_income.actual[1],
      data.repair_income.actual[2],
      data.repair_income.actual[3],
      data.repair_income.actual.tt,
    ]);
    // total
    sheet.addRow([
      "",
      "",
      "",
      "",
      "total",
      data.total[4],
      data.total[5],
      data.total[6],
      data.total[7],
      data.total[8],
      data.total[9],
      data.total[10],
      data.total[11],
      data.total[12],
      data.total[1],
      data.total[2],
      data.total[3],
      data.total.tt,
    ]);
    //percent
    sheet.addRow([
      "",
      "",
      "",
      "",
      "%",
      data.percent[4],
      data.percent[5],
      data.percent[6],
      data.percent[7],
      data.percent[8],
      data.percent[9],
      data.percent[10],
      data.percent[11],
      data.percent[12],
      data.percent[1],
      data.percent[2],
      data.percent[3],
      data.percent.tt,
    ]);
    //
    sheet.addRow([
      "",
      "",
      "",
      "",
      "CLY",
      data.cly[4],
      data.cly[5],
      data.cly[6],
      data.cly[7],
      data.cly[8],
      data.cly[9],
      data.cly[10],
      data.cly[11],
      data.cly[12],
      data.cly[1],
      data.cly[2],
      data.cly[3],
      data.cly.tt,
    ]);
    //
    sheet.addRow([
      "",
      "",
      "",
      "",
      "trend",
      data.trend[4],
      data.trend[5],
      data.trend[6],
      data.trend[7],
      data.trend[8],
      data.trend[9],
      data.trend[10],
      data.trend[11],
      data.trend[12],
      data.trend[1],
      data.trend[2],
      data.trend[3],
      data.trend.tt,
    ]);
    sheet.mergeCells("C3:C13")
    const dealernameCell = sheet.getCell("C3");
    dealernameCell.value = "TTL";
    dealernameCell.font = { name: "Phetsarath OT", bold: true, size: 16, color: { argb: "000000" } };
    dealernameCell.alignment = { horizontal: "center", vertical: "middle" };
    dealernameCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "70AD47" },
    };



    //dealer NCX Group
    const DLNCX = findDealerGroup("NCX group");
    const TR1 = findDealerGroup("TR1");
    const TR2 = findDealerGroup("TR2");
    const TR3 = findDealerGroup("TR3");
    const TR4 = findDealerGroup("TR4");

    // console.log(DLNCX)

    if (DLNCX.length > 0) {
      const lastRowNumber = sheet.rowCount;
      sheet.mergeCells(`A${lastRowNumber + 1}:R${lastRowNumber + 1}`);
      const titleCell = sheet.getCell(`A${sheet.rowCount + 1}`);
      titleCell.value = "NCX GROUP";
      titleCell.font = { name: "Phetsarath OT", bold: true, size: 12, color: { argb: "000000" } };
      titleCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "ff9933" },
      };

      const headerRow = sheet.addRow(["No", "Mech", "Dealer name", "Lift", "Type", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Total"]);
      headerRow.eachCell((cell) => {
        cell.font = { name: "Phetsarath OT", bold: true, color: { argb: "FF000000" } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "00B0F0" },
        };
      });
      for (const i of DLNCX) {
        const lastRowNumber = sheet.rowCount;

        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍລົດ",
          i.reports.car_sales.target[4],
          i.reports.car_sales.target[5],
          i.reports.car_sales.target[6],
          i.reports.car_sales.target[7],
          i.reports.car_sales.target[8],
          i.reports.car_sales.target[9],
          i.reports.car_sales.target[10],
          i.reports.car_sales.target[11],
          i.reports.car_sales.target[12],
          i.reports.car_sales.target[1],
          i.reports.car_sales.target[2],
          i.reports.car_sales.target[3],
          i.reports.car_sales.target.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍລົດໄດ້ໂຕຈິງ",
          i.reports.car_sales.actual[4],
          i.reports.car_sales.actual[5],
          i.reports.car_sales.actual[6],
          i.reports.car_sales.actual[7],
          i.reports.car_sales.actual[8],
          i.reports.car_sales.actual[9],
          i.reports.car_sales.actual[10],
          i.reports.car_sales.actual[11],
          i.reports.car_sales.actual[12],
          i.reports.car_sales.actual[1],
          i.reports.car_sales.actual[2],
          i.reports.car_sales.actual[3],
          i.reports.car_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍຂາຍອາໄຫຼ່
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍອາໄຫຼ່",
          i.reports.equipment_sales.target[4],
          i.reports.equipment_sales.target[5],
          i.reports.equipment_sales.target[6],
          i.reports.equipment_sales.target[7],
          i.reports.equipment_sales.target[8],
          i.reports.equipment_sales.target[9],
          i.reports.equipment_sales.target[10],
          i.reports.equipment_sales.target[11],
          i.reports.equipment_sales.target[12],
          i.reports.equipment_sales.target[1],
          i.reports.equipment_sales.target[2],
          i.reports.equipment_sales.target[3],
          i.reports.equipment_sales.target.tt,
        ]);
        // ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ",
          i.reports.equipment_sales.actual[4],
          i.reports.equipment_sales.actual[5],
          i.reports.equipment_sales.actual[6],
          i.reports.equipment_sales.actual[7],
          i.reports.equipment_sales.actual[8],
          i.reports.equipment_sales.actual[9],
          i.reports.equipment_sales.actual[10],
          i.reports.equipment_sales.actual[11],
          i.reports.equipment_sales.actual[12],
          i.reports.equipment_sales.actual[1],
          i.reports.equipment_sales.actual[2],
          i.reports.equipment_sales.actual[3],
          i.reports.equipment_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍສ້ອມແປງລົດ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍສ້ອມແປງລົດ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        // total
        sheet.addRow([
          "",
          "",
          "",
          "",
          "total",
          i.reports.total[4],
          i.reports.total[5],
          i.reports.total[6],
          i.reports.total[7],
          i.reports.total[8],
          i.reports.total[9],
          i.reports.total[10],
          i.reports.total[11],
          i.reports.total[12],
          i.reports.total[1],
          i.reports.total[2],
          i.reports.total[3],
          i.reports.total.tt,
        ]);
        //percent
        sheet.addRow([
          "",
          "",
          "",
          "",
          "%",
          i.reports.percent[4],
          i.reports.percent[5],
          i.reports.percent[6],
          i.reports.percent[7],
          i.reports.percent[8],
          i.reports.percent[9],
          i.reports.percent[10],
          i.reports.percent[11],
          i.reports.percent[12],
          i.reports.percent[1],
          i.reports.percent[2],
          i.reports.percent[3],
          i.reports.percent.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "CLY",
          i.reports.cly[4],
          i.reports.cly[5],
          i.reports.cly[6],
          i.reports.cly[7],
          i.reports.cly[8],
          i.reports.cly[9],
          i.reports.cly[10],
          i.reports.cly[11],
          i.reports.cly[12],
          i.reports.cly[1],
          i.reports.cly[2],
          i.reports.cly[3],
          i.reports.cly.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "trend",
          i.reports.trend[4],
          i.reports.trend[5],
          i.reports.trend[6],
          i.reports.trend[7],
          i.reports.trend[8],
          i.reports.trend[9],
          i.reports.trend[10],
          i.reports.trend[11],
          i.reports.trend[12],
          i.reports.trend[1],
          i.reports.trend[2],
          i.reports.trend[3],
          i.reports.trend.tt,
        ]);
        sheet.mergeCells(`C${lastRowNumber + 1}:C${lastRowNumber + 11}`)
        const dealernameCell = sheet.getCell(`C${lastRowNumber + 1}`);
        dealernameCell.value = i.name;
        dealernameCell.font = { name: "Phetsarath OT", bold: true, size: 16, color: { argb: "000000" } };
        dealernameCell.alignment = { horizontal: "center", vertical: "middle" };
        dealernameCell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "70AD47" },
        };
        // console.log(row_active)
      }
    }
    if (TR1.length > 0) {
      const lastRowNumber = sheet.rowCount;
      sheet.mergeCells(`A${lastRowNumber + 1}:R${lastRowNumber + 1}`);
      const titleCell = sheet.getCell(`A${sheet.rowCount + 1}`);
      titleCell.value = "NCX GROUP";
      titleCell.font = { name: "Phetsarath OT", bold: true, size: 12, color: { argb: "000000" } };
      titleCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "ff9933" },
      };

      const headerRow = sheet.addRow(["No", "Mech", "Dealer name", "Lift", "Type", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Total"]);
      headerRow.eachCell((cell) => {
        cell.font = { name: "Phetsarath OT", bold: true, color: { argb: "FF000000" } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "00B0F0" },
        };
      });
      for (const i of DLNCX) {
        const lastRowNumber = sheet.rowCount;

        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍລົດ",
          i.reports.car_sales.target[4],
          i.reports.car_sales.target[5],
          i.reports.car_sales.target[6],
          i.reports.car_sales.target[7],
          i.reports.car_sales.target[8],
          i.reports.car_sales.target[9],
          i.reports.car_sales.target[10],
          i.reports.car_sales.target[11],
          i.reports.car_sales.target[12],
          i.reports.car_sales.target[1],
          i.reports.car_sales.target[2],
          i.reports.car_sales.target[3],
          i.reports.car_sales.target.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍລົດໄດ້ໂຕຈິງ",
          i.reports.car_sales.actual[4],
          i.reports.car_sales.actual[5],
          i.reports.car_sales.actual[6],
          i.reports.car_sales.actual[7],
          i.reports.car_sales.actual[8],
          i.reports.car_sales.actual[9],
          i.reports.car_sales.actual[10],
          i.reports.car_sales.actual[11],
          i.reports.car_sales.actual[12],
          i.reports.car_sales.actual[1],
          i.reports.car_sales.actual[2],
          i.reports.car_sales.actual[3],
          i.reports.car_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍຂາຍອາໄຫຼ່
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍອາໄຫຼ່",
          i.reports.equipment_sales.target[4],
          i.reports.equipment_sales.target[5],
          i.reports.equipment_sales.target[6],
          i.reports.equipment_sales.target[7],
          i.reports.equipment_sales.target[8],
          i.reports.equipment_sales.target[9],
          i.reports.equipment_sales.target[10],
          i.reports.equipment_sales.target[11],
          i.reports.equipment_sales.target[12],
          i.reports.equipment_sales.target[1],
          i.reports.equipment_sales.target[2],
          i.reports.equipment_sales.target[3],
          i.reports.equipment_sales.target.tt,
        ]);
        // ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ",
          i.reports.equipment_sales.actual[4],
          i.reports.equipment_sales.actual[5],
          i.reports.equipment_sales.actual[6],
          i.reports.equipment_sales.actual[7],
          i.reports.equipment_sales.actual[8],
          i.reports.equipment_sales.actual[9],
          i.reports.equipment_sales.actual[10],
          i.reports.equipment_sales.actual[11],
          i.reports.equipment_sales.actual[12],
          i.reports.equipment_sales.actual[1],
          i.reports.equipment_sales.actual[2],
          i.reports.equipment_sales.actual[3],
          i.reports.equipment_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍສ້ອມແປງລົດ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍສ້ອມແປງລົດ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        // total
        sheet.addRow([
          "",
          "",
          "",
          "",
          "total",
          i.reports.total[4],
          i.reports.total[5],
          i.reports.total[6],
          i.reports.total[7],
          i.reports.total[8],
          i.reports.total[9],
          i.reports.total[10],
          i.reports.total[11],
          i.reports.total[12],
          i.reports.total[1],
          i.reports.total[2],
          i.reports.total[3],
          i.reports.total.tt,
        ]);
        //percent
        sheet.addRow([
          "",
          "",
          "",
          "",
          "%",
          i.reports.percent[4],
          i.reports.percent[5],
          i.reports.percent[6],
          i.reports.percent[7],
          i.reports.percent[8],
          i.reports.percent[9],
          i.reports.percent[10],
          i.reports.percent[11],
          i.reports.percent[12],
          i.reports.percent[1],
          i.reports.percent[2],
          i.reports.percent[3],
          i.reports.percent.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "CLY",
          i.reports.cly[4],
          i.reports.cly[5],
          i.reports.cly[6],
          i.reports.cly[7],
          i.reports.cly[8],
          i.reports.cly[9],
          i.reports.cly[10],
          i.reports.cly[11],
          i.reports.cly[12],
          i.reports.cly[1],
          i.reports.cly[2],
          i.reports.cly[3],
          i.reports.cly.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "trend",
          i.reports.trend[4],
          i.reports.trend[5],
          i.reports.trend[6],
          i.reports.trend[7],
          i.reports.trend[8],
          i.reports.trend[9],
          i.reports.trend[10],
          i.reports.trend[11],
          i.reports.trend[12],
          i.reports.trend[1],
          i.reports.trend[2],
          i.reports.trend[3],
          i.reports.trend.tt,
        ]);
        sheet.mergeCells(`C${lastRowNumber + 1}:C${lastRowNumber + 11}`)
        const dealernameCell = sheet.getCell(`C${lastRowNumber + 1}`);
        dealernameCell.value = i.name;
        dealernameCell.font = { name: "Phetsarath OT", bold: true, size: 16, color: { argb: "000000" } };
        dealernameCell.alignment = { horizontal: "center", vertical: "middle" };
        dealernameCell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "70AD47" },
        };
        // console.log(row_active)
      }
    }
    if (TR2.length > 0) {
      const lastRowNumber = sheet.rowCount;
      sheet.mergeCells(`A${lastRowNumber + 1}:R${lastRowNumber + 1}`);
      const titleCell = sheet.getCell(`A${sheet.rowCount + 1}`);
      titleCell.value = "TR2";
      titleCell.font = { name: "Phetsarath OT", bold: true, size: 12, color: { argb: "000000" } };
      titleCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "ff9933" },
      };

      const headerRow = sheet.addRow(["No", "Mech", "Dealer name", "Lift", "Type", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Total"]);
      headerRow.eachCell((cell) => {
        cell.font = { name: "Phetsarath OT", bold: true, color: { argb: "FF000000" } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "00B0F0" },
        };
      });
      for (const i of DLNCX) {
        const lastRowNumber = sheet.rowCount;

        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍລົດ",
          i.reports.car_sales.target[4],
          i.reports.car_sales.target[5],
          i.reports.car_sales.target[6],
          i.reports.car_sales.target[7],
          i.reports.car_sales.target[8],
          i.reports.car_sales.target[9],
          i.reports.car_sales.target[10],
          i.reports.car_sales.target[11],
          i.reports.car_sales.target[12],
          i.reports.car_sales.target[1],
          i.reports.car_sales.target[2],
          i.reports.car_sales.target[3],
          i.reports.car_sales.target.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍລົດໄດ້ໂຕຈິງ",
          i.reports.car_sales.actual[4],
          i.reports.car_sales.actual[5],
          i.reports.car_sales.actual[6],
          i.reports.car_sales.actual[7],
          i.reports.car_sales.actual[8],
          i.reports.car_sales.actual[9],
          i.reports.car_sales.actual[10],
          i.reports.car_sales.actual[11],
          i.reports.car_sales.actual[12],
          i.reports.car_sales.actual[1],
          i.reports.car_sales.actual[2],
          i.reports.car_sales.actual[3],
          i.reports.car_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍຂາຍອາໄຫຼ່
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍອາໄຫຼ່",
          i.reports.equipment_sales.target[4],
          i.reports.equipment_sales.target[5],
          i.reports.equipment_sales.target[6],
          i.reports.equipment_sales.target[7],
          i.reports.equipment_sales.target[8],
          i.reports.equipment_sales.target[9],
          i.reports.equipment_sales.target[10],
          i.reports.equipment_sales.target[11],
          i.reports.equipment_sales.target[12],
          i.reports.equipment_sales.target[1],
          i.reports.equipment_sales.target[2],
          i.reports.equipment_sales.target[3],
          i.reports.equipment_sales.target.tt,
        ]);
        // ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ",
          i.reports.equipment_sales.actual[4],
          i.reports.equipment_sales.actual[5],
          i.reports.equipment_sales.actual[6],
          i.reports.equipment_sales.actual[7],
          i.reports.equipment_sales.actual[8],
          i.reports.equipment_sales.actual[9],
          i.reports.equipment_sales.actual[10],
          i.reports.equipment_sales.actual[11],
          i.reports.equipment_sales.actual[12],
          i.reports.equipment_sales.actual[1],
          i.reports.equipment_sales.actual[2],
          i.reports.equipment_sales.actual[3],
          i.reports.equipment_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍສ້ອມແປງລົດ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍສ້ອມແປງລົດ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        // total
        sheet.addRow([
          "",
          "",
          "",
          "",
          "total",
          i.reports.total[4],
          i.reports.total[5],
          i.reports.total[6],
          i.reports.total[7],
          i.reports.total[8],
          i.reports.total[9],
          i.reports.total[10],
          i.reports.total[11],
          i.reports.total[12],
          i.reports.total[1],
          i.reports.total[2],
          i.reports.total[3],
          i.reports.total.tt,
        ]);
        //percent
        sheet.addRow([
          "",
          "",
          "",
          "",
          "%",
          i.reports.percent[4],
          i.reports.percent[5],
          i.reports.percent[6],
          i.reports.percent[7],
          i.reports.percent[8],
          i.reports.percent[9],
          i.reports.percent[10],
          i.reports.percent[11],
          i.reports.percent[12],
          i.reports.percent[1],
          i.reports.percent[2],
          i.reports.percent[3],
          i.reports.percent.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "CLY",
          i.reports.cly[4],
          i.reports.cly[5],
          i.reports.cly[6],
          i.reports.cly[7],
          i.reports.cly[8],
          i.reports.cly[9],
          i.reports.cly[10],
          i.reports.cly[11],
          i.reports.cly[12],
          i.reports.cly[1],
          i.reports.cly[2],
          i.reports.cly[3],
          i.reports.cly.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "trend",
          i.reports.trend[4],
          i.reports.trend[5],
          i.reports.trend[6],
          i.reports.trend[7],
          i.reports.trend[8],
          i.reports.trend[9],
          i.reports.trend[10],
          i.reports.trend[11],
          i.reports.trend[12],
          i.reports.trend[1],
          i.reports.trend[2],
          i.reports.trend[3],
          i.reports.trend.tt,
        ]);
        sheet.mergeCells(`C${lastRowNumber + 1}:C${lastRowNumber + 11}`)
        const dealernameCell = sheet.getCell(`C${lastRowNumber + 1}`);
        dealernameCell.value = i.name;
        dealernameCell.font = { name: "Phetsarath OT", bold: true, size: 16, color: { argb: "000000" } };
        dealernameCell.alignment = { horizontal: "center", vertical: "middle" };
        dealernameCell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "70AD47" },
        };
        // console.log(row_active)
      }
    }
    if (TR3.length > 0) {
      const lastRowNumber = sheet.rowCount;
      sheet.mergeCells(`A${lastRowNumber + 1}:R${lastRowNumber + 1}`);
      const titleCell = sheet.getCell(`A${sheet.rowCount + 1}`);
      titleCell.value = "TR3";
      titleCell.font = { name: "Phetsarath OT", bold: true, size: 12, color: { argb: "000000" } };
      titleCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "ff9933" },
      };

      const headerRow = sheet.addRow(["No", "Mech", "Dealer name", "Lift", "Type", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Total"]);
      headerRow.eachCell((cell) => {
        cell.font = { name: "Phetsarath OT", bold: true, color: { argb: "FF000000" } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "00B0F0" },
        };
      });
      for (const i of DLNCX) {
        const lastRowNumber = sheet.rowCount;

        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍລົດ",
          i.reports.car_sales.target[4],
          i.reports.car_sales.target[5],
          i.reports.car_sales.target[6],
          i.reports.car_sales.target[7],
          i.reports.car_sales.target[8],
          i.reports.car_sales.target[9],
          i.reports.car_sales.target[10],
          i.reports.car_sales.target[11],
          i.reports.car_sales.target[12],
          i.reports.car_sales.target[1],
          i.reports.car_sales.target[2],
          i.reports.car_sales.target[3],
          i.reports.car_sales.target.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍລົດໄດ້ໂຕຈິງ",
          i.reports.car_sales.actual[4],
          i.reports.car_sales.actual[5],
          i.reports.car_sales.actual[6],
          i.reports.car_sales.actual[7],
          i.reports.car_sales.actual[8],
          i.reports.car_sales.actual[9],
          i.reports.car_sales.actual[10],
          i.reports.car_sales.actual[11],
          i.reports.car_sales.actual[12],
          i.reports.car_sales.actual[1],
          i.reports.car_sales.actual[2],
          i.reports.car_sales.actual[3],
          i.reports.car_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍຂາຍອາໄຫຼ່
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍອາໄຫຼ່",
          i.reports.equipment_sales.target[4],
          i.reports.equipment_sales.target[5],
          i.reports.equipment_sales.target[6],
          i.reports.equipment_sales.target[7],
          i.reports.equipment_sales.target[8],
          i.reports.equipment_sales.target[9],
          i.reports.equipment_sales.target[10],
          i.reports.equipment_sales.target[11],
          i.reports.equipment_sales.target[12],
          i.reports.equipment_sales.target[1],
          i.reports.equipment_sales.target[2],
          i.reports.equipment_sales.target[3],
          i.reports.equipment_sales.target.tt,
        ]);
        // ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ",
          i.reports.equipment_sales.actual[4],
          i.reports.equipment_sales.actual[5],
          i.reports.equipment_sales.actual[6],
          i.reports.equipment_sales.actual[7],
          i.reports.equipment_sales.actual[8],
          i.reports.equipment_sales.actual[9],
          i.reports.equipment_sales.actual[10],
          i.reports.equipment_sales.actual[11],
          i.reports.equipment_sales.actual[12],
          i.reports.equipment_sales.actual[1],
          i.reports.equipment_sales.actual[2],
          i.reports.equipment_sales.actual[3],
          i.reports.equipment_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍສ້ອມແປງລົດ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍສ້ອມແປງລົດ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        // total
        sheet.addRow([
          "",
          "",
          "",
          "",
          "total",
          i.reports.total[4],
          i.reports.total[5],
          i.reports.total[6],
          i.reports.total[7],
          i.reports.total[8],
          i.reports.total[9],
          i.reports.total[10],
          i.reports.total[11],
          i.reports.total[12],
          i.reports.total[1],
          i.reports.total[2],
          i.reports.total[3],
          i.reports.total.tt,
        ]);
        //percent
        sheet.addRow([
          "",
          "",
          "",
          "",
          "%",
          i.reports.percent[4],
          i.reports.percent[5],
          i.reports.percent[6],
          i.reports.percent[7],
          i.reports.percent[8],
          i.reports.percent[9],
          i.reports.percent[10],
          i.reports.percent[11],
          i.reports.percent[12],
          i.reports.percent[1],
          i.reports.percent[2],
          i.reports.percent[3],
          i.reports.percent.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "CLY",
          i.reports.cly[4],
          i.reports.cly[5],
          i.reports.cly[6],
          i.reports.cly[7],
          i.reports.cly[8],
          i.reports.cly[9],
          i.reports.cly[10],
          i.reports.cly[11],
          i.reports.cly[12],
          i.reports.cly[1],
          i.reports.cly[2],
          i.reports.cly[3],
          i.reports.cly.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "trend",
          i.reports.trend[4],
          i.reports.trend[5],
          i.reports.trend[6],
          i.reports.trend[7],
          i.reports.trend[8],
          i.reports.trend[9],
          i.reports.trend[10],
          i.reports.trend[11],
          i.reports.trend[12],
          i.reports.trend[1],
          i.reports.trend[2],
          i.reports.trend[3],
          i.reports.trend.tt,
        ]);
        sheet.mergeCells(`C${lastRowNumber + 1}:C${lastRowNumber + 11}`)
        const dealernameCell = sheet.getCell(`C${lastRowNumber + 1}`);
        dealernameCell.value = i.name;
        dealernameCell.font = { name: "Phetsarath OT", bold: true, size: 16, color: { argb: "000000" } };
        dealernameCell.alignment = { horizontal: "center", vertical: "middle" };
        dealernameCell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "70AD47" },
        };
        // console.log(row_active)
      }
    }
    if (TR4.length > 0) {
      const lastRowNumber = sheet.rowCount;
      sheet.mergeCells(`A${lastRowNumber + 1}:R${lastRowNumber + 1}`);
      const titleCell = sheet.getCell(`A${sheet.rowCount + 1}`);
      titleCell.value = "TR4";
      titleCell.font = { name: "Phetsarath OT", bold: true, size: 12, color: { argb: "000000" } };
      titleCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "ff9933" },
      };

      const headerRow = sheet.addRow(["No", "Mech", "Dealer name", "Lift", "Type", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Total"]);
      headerRow.eachCell((cell) => {
        cell.font = { name: "Phetsarath OT", bold: true, color: { argb: "FF000000" } };
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "00B0F0" },
        };
      });
      for (const i of DLNCX) {
        const lastRowNumber = sheet.rowCount;

        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍລົດ",
          i.reports.car_sales.target[4],
          i.reports.car_sales.target[5],
          i.reports.car_sales.target[6],
          i.reports.car_sales.target[7],
          i.reports.car_sales.target[8],
          i.reports.car_sales.target[9],
          i.reports.car_sales.target[10],
          i.reports.car_sales.target[11],
          i.reports.car_sales.target[12],
          i.reports.car_sales.target[1],
          i.reports.car_sales.target[2],
          i.reports.car_sales.target[3],
          i.reports.car_sales.target.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍລົດໄດ້ໂຕຈິງ",
          i.reports.car_sales.actual[4],
          i.reports.car_sales.actual[5],
          i.reports.car_sales.actual[6],
          i.reports.car_sales.actual[7],
          i.reports.car_sales.actual[8],
          i.reports.car_sales.actual[9],
          i.reports.car_sales.actual[10],
          i.reports.car_sales.actual[11],
          i.reports.car_sales.actual[12],
          i.reports.car_sales.actual[1],
          i.reports.car_sales.actual[2],
          i.reports.car_sales.actual[3],
          i.reports.car_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍຂາຍອາໄຫຼ່
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍຂາຍອາໄຫຼ່",
          i.reports.equipment_sales.target[4],
          i.reports.equipment_sales.target[5],
          i.reports.equipment_sales.target[6],
          i.reports.equipment_sales.target[7],
          i.reports.equipment_sales.target[8],
          i.reports.equipment_sales.target[9],
          i.reports.equipment_sales.target[10],
          i.reports.equipment_sales.target[11],
          i.reports.equipment_sales.target[12],
          i.reports.equipment_sales.target[1],
          i.reports.equipment_sales.target[2],
          i.reports.equipment_sales.target[3],
          i.reports.equipment_sales.target.tt,
        ]);
        // ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຂາຍອາໄຫຼ່ໄດ້ໂຕຈິງ",
          i.reports.equipment_sales.actual[4],
          i.reports.equipment_sales.actual[5],
          i.reports.equipment_sales.actual[6],
          i.reports.equipment_sales.actual[7],
          i.reports.equipment_sales.actual[8],
          i.reports.equipment_sales.actual[9],
          i.reports.equipment_sales.actual[10],
          i.reports.equipment_sales.actual[11],
          i.reports.equipment_sales.actual[12],
          i.reports.equipment_sales.actual[1],
          i.reports.equipment_sales.actual[2],
          i.reports.equipment_sales.actual[3],
          i.reports.equipment_sales.actual.tt,
        ]);
        // ເປົ້າໝາຍສ້ອມແປງລົດ
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ເປົ້າໝາຍສ້ອມແປງລົດ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        sheet.addRow([
          "",
          "",
          "",
          "",
          "ຍອດສ້ອມແປງໄດ້ໂຕຈິງ",
          i.reports.repair_income.actual[4],
          i.reports.repair_income.actual[5],
          i.reports.repair_income.actual[6],
          i.reports.repair_income.actual[7],
          i.reports.repair_income.actual[8],
          i.reports.repair_income.actual[9],
          i.reports.repair_income.actual[10],
          i.reports.repair_income.actual[11],
          i.reports.repair_income.actual[12],
          i.reports.repair_income.actual[1],
          i.reports.repair_income.actual[2],
          i.reports.repair_income.actual[3],
          i.reports.repair_income.actual.tt,
        ]);
        // total
        sheet.addRow([
          "",
          "",
          "",
          "",
          "total",
          i.reports.total[4],
          i.reports.total[5],
          i.reports.total[6],
          i.reports.total[7],
          i.reports.total[8],
          i.reports.total[9],
          i.reports.total[10],
          i.reports.total[11],
          i.reports.total[12],
          i.reports.total[1],
          i.reports.total[2],
          i.reports.total[3],
          i.reports.total.tt,
        ]);
        //percent
        sheet.addRow([
          "",
          "",
          "",
          "",
          "%",
          i.reports.percent[4],
          i.reports.percent[5],
          i.reports.percent[6],
          i.reports.percent[7],
          i.reports.percent[8],
          i.reports.percent[9],
          i.reports.percent[10],
          i.reports.percent[11],
          i.reports.percent[12],
          i.reports.percent[1],
          i.reports.percent[2],
          i.reports.percent[3],
          i.reports.percent.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "CLY",
          i.reports.cly[4],
          i.reports.cly[5],
          i.reports.cly[6],
          i.reports.cly[7],
          i.reports.cly[8],
          i.reports.cly[9],
          i.reports.cly[10],
          i.reports.cly[11],
          i.reports.cly[12],
          i.reports.cly[1],
          i.reports.cly[2],
          i.reports.cly[3],
          i.reports.cly.tt,
        ]);
        //
        sheet.addRow([
          "",
          "",
          "",
          "",
          "trend",
          i.reports.trend[4],
          i.reports.trend[5],
          i.reports.trend[6],
          i.reports.trend[7],
          i.reports.trend[8],
          i.reports.trend[9],
          i.reports.trend[10],
          i.reports.trend[11],
          i.reports.trend[12],
          i.reports.trend[1],
          i.reports.trend[2],
          i.reports.trend[3],
          i.reports.trend.tt,
        ]);
        sheet.mergeCells(`C${lastRowNumber + 1}:C${lastRowNumber + 11}`)
        const dealernameCell = sheet.getCell(`C${lastRowNumber + 1}`);
        dealernameCell.value = i.name;
        dealernameCell.font = { name: "Phetsarath OT", bold: true, size: 16, color: { argb: "000000" } };
        dealernameCell.alignment = { horizontal: "center", vertical: "middle" };
        dealernameCell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "70AD47" },
        };
        // console.log(row_active)
      }
    }
    


    // === Set font ทั้ง sheet ===
    sheet.eachRow((row, rowNumber) => {
      row.eachCell((cell) => {
        cell.font = { name: "Phetsarath OT", size: 12 };
        cell.alignment = { horizontal: "center", vertical: "middle" };
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });
    titleCell.alignment = { horizontal: "center", vertical: "middle" };

    for (var i = 6; i <= 18; i++) {
      sheet.getColumn(i).numFmt = "#,##0.00";
      // sheet.getColumn(i).alignment = { horizontal: "right", vertical: "middle" };
    }
    // === Save file ===
    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer]), "report.xlsx");
  }
  const findDealerGroup = (key: string) => {
    return dealerData.filter((x) =>
      x.area === key
    );
  }
  return (
    <div className=' px-10'>
      <div className='mt-5  flex justify-between'>
        <div className=' flex  gap-4 w-1/3 '>
          <div onClick={() => setBtnSelected(1)} className={` w-full py-2 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 1 ? ' bg-my-active text-white shadow-lg' : 'bg-gray-100 dark:text-black opacity-50'} `}>ລາຍລະອຽດທົ່ວປະເທດ</div>
          <div onClick={() => setBtnSelected(2)} className={` w-full  py-2 px-4 rouned-lg text-center text-sm rounded-lg ${btnSelected === 2 ? '  bg-my-active text-white shadow-lg' : 'bg-gray-100 dark:text-black opacity-50'} `}>ລາຍລະອຽດແຕ່ລະສາຂາ</div>
        </div>
        <div>
          <Button onClick={exportExcel2} className='cursor-pointer bg-green-500 text-white'><RiFileExcel2Line /> export</Button>
        </div>
      </div>
      <div className=' mt-3'>
        {
          btnSelected === 1 && <AdminReport />
        }
        {
          btnSelected === 2 && <DealerReport />
        }
      </div>
    </div>
  )
}

export default page