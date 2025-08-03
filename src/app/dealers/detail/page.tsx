import { Suspense } from "react"
import VehicleDetail from "../component/DealerDetail"


const page = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <VehicleDetail />
        </Suspense>

    )
}

export default page
