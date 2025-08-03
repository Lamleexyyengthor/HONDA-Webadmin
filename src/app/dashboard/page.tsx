"use client"

import ShowItem from "./component/ShowItem"
import ChartBarInteractive from "./component/Chart"
export default function Dashboard() {
    return (
        <>
            <section className=" w-full mt-5">
                <ShowItem />
            </section>
            <section className=" w-full mt-5">
                <ChartBarInteractive />
            </section>
        </>
    )
}
