"use client"

import ShowItem from "./component/ShowItem"
import ChartBarInteractive from "./component/Chart"
import { ChartPieDonutActive } from "./component/ChartForOneDay"
import OrderList from "./component/OrderList"
import OrderMotoList from "./component/OrderMotoList"
import { ChartBarLabel } from "./component/Chart2"
export default function Dashboard() {
    return (
        <>
            <section className=" w-full mt-5 px-10">
                <ShowItem />
            </section>
            <section className=" w-full mt-5 px-10">
                <div className=" flex justify-between gap-3">
                    <div className="w-2/6">
                        <ChartPieDonutActive />
                    </div>
                    <div className=" w-4/6  ">
                        <ChartBarLabel />
                    </div>
                </div>
            </section>
            <section className=" w-full mt-5 pb-10">
                <div className=" flex justify-between items-center gap-3">
                    <div className=" w-full bg-card rounded-lg text-card-foreground p-4 shadow-lg border">
                        <OrderMotoList />

                    </div>
                    <div className=" w-full bg-card rounded-lg text-card-foreground p-4 shadow-lg border">
                        <OrderList />

                    </div>
                </div>
            </section>
        </>
    )
}
