import { Input } from '@/components/ui/input';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import React from 'react'
import { useTranslation } from 'react-i18next'

const ManageUser = () => {
    const itemsPerPage = 5;
    const [key, setKey] = React.useState("");

    const [currentPage, setCurrentPage] = React.useState(1);
    const [currentData, setCurrentData] = React.useState<any>([]);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = data.slice(startIndex, endIndex);

    const totalPages = Math.ceil(data.length / itemsPerPage);

    const { t } = useTranslation();


    React.useEffect(() => {
        setCurrentData(paginatedData)
    }, [currentPage])
    React.useEffect(() => {
        if (key !== "") {
            setCurrentData(searchUsers())
        } else {
            setCurrentData(paginatedData)
        }
    }, [key])
    function searchUsers() {
        const lowerKeyword = key.toLowerCase();

        return data.filter(user =>
            user.fullname.toLowerCase().includes(lowerKeyword) ||
            user.position.toLowerCase().includes(lowerKeyword) ||
            user.username.toLowerCase().includes(lowerKeyword) ||
            user.phone.includes(key)
        );
    }
    return (
        <>
            <Input type='text' value={key} onChange={(e) => setKey(e.target.value)} placeholder={t('search')} className=' w-1/6' />
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="">{t("table.fullname")}</TableHead>
                        <TableHead>{t("table.username")}</TableHead>
                        <TableHead>{t("table.phone")}</TableHead>
                        <TableHead>{t("table.position")}</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {currentData.map((item: any) => (
                        <TableRow key={item.username} className=" dark:hover:bg-background hover:bg-primary hover:text-foreground">
                            <TableCell className="font-medium">{item.fullname}</TableCell>
                            <TableCell>{item.username}</TableCell>
                            <TableCell>{item.phone}</TableCell>
                            <TableCell>
                                <Select>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder={item.position} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>{item.position}</SelectLabel>
                                            <SelectItem value="admin">Admin</SelectItem>
                                            <SelectItem value="manager">Manager</SelectItem>
                                            <SelectItem value="staff">Staff</SelectItem>
                                            <SelectItem value="customer">Customer</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </TableCell>
                            <TableCell>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            {!key && <Pagination className="mt-5 w-full">
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                        />
                    </PaginationItem>

                    {Array.from({ length: totalPages }).map((_, index) => (
                        <PaginationItem key={index}>
                            <PaginationLink
                                isActive={currentPage === index + 1}
                                onClick={() => setCurrentPage(index + 1)}
                            >
                                {index + 1}
                            </PaginationLink>
                        </PaginationItem>
                    ))}

                    <PaginationItem>
                        <PaginationNext
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>}
        </>

    )
}

export default ManageUser
const data = [
    { fullname: "soulixai vilasit", username: "souvls", phone: "02056388013", position: "admin" },
    { "fullname": "User Fullname 1", "username": "user1", "phone": "02034819273", "position": "staff" },
    { "fullname": "User Fullname 2", "username": "user2", "phone": "02057482910", "position": "admin" },
    { "fullname": "User Fullname 3", "username": "user3", "phone": "02091238475", "position": "customer" },
    { "fullname": "User Fullname 4", "username": "user4", "phone": "02063491720", "position": "manager" },
    { "fullname": "User Fullname 5", "username": "user5", "phone": "02084917263", "position": "staff" },
    { "fullname": "User Fullname 6", "username": "user6", "phone": "02075839201", "position": "customer" },
    { "fullname": "User Fullname 7", "username": "user7", "phone": "02018374629", "position": "admin" },
    { "fullname": "User Fullname 8", "username": "user8", "phone": "02094736284", "position": "manager" },
    { "fullname": "User Fullname 9", "username": "user9", "phone": "02037482910", "position": "staff" },
    { "fullname": "User Fullname 10", "username": "user10", "phone": "02058492018", "position": "customer" },
    { "fullname": "User Fullname 11", "username": "user11", "phone": "02018274639", "position": "admin" },
    { "fullname": "User Fullname 12", "username": "user12", "phone": "02091837465", "position": "manager" },
    { "fullname": "User Fullname 13", "username": "user13", "phone": "02038475629", "position": "staff" },
    { "fullname": "User Fullname 14", "username": "user14", "phone": "02058392017", "position": "customer" },
    { "fullname": "User Fullname 15", "username": "user15", "phone": "02084719263", "position": "admin" },
    { "fullname": "User Fullname 16", "username": "user16", "phone": "02075849302", "position": "manager" },
    { "fullname": "User Fullname 17", "username": "user17", "phone": "02018394725", "position": "staff" },
    { "fullname": "User Fullname 18", "username": "user18", "phone": "02094736291", "position": "customer" },
    { "fullname": "User Fullname 19", "username": "user19", "phone": "02037492810", "position": "admin" },
    { "fullname": "User Fullname 20", "username": "user20", "phone": "02058493728", "position": "manager" },
    { "fullname": "User Fullname 21", "username": "user21", "phone": "02018237469", "position": "staff" },
    { "fullname": "User Fullname 22", "username": "user22", "phone": "02091837265", "position": "customer" },
    { "fullname": "User Fullname 23", "username": "user23", "phone": "02038475619", "position": "admin" },
    { "fullname": "User Fullname 24", "username": "user24", "phone": "02058391027", "position": "manager" },
    { "fullname": "User Fullname 25", "username": "user25", "phone": "02084719236", "position": "staff" },
    { "fullname": "User Fullname 26", "username": "user26", "phone": "02075849381", "position": "customer" },
    { "fullname": "User Fullname 27", "username": "user27", "phone": "02018394729", "position": "admin" },
    { "fullname": "User Fullname 28", "username": "user28", "phone": "02094736287", "position": "manager" },
    { "fullname": "User Fullname 29", "username": "user29", "phone": "02037492830", "position": "staff" },
    { "fullname": "User Fullname 30", "username": "user30", "phone": "02058493720", "position": "customer" },
    { "fullname": "User Fullname 31", "username": "user31", "phone": "02018237461", "position": "admin" },
    { "fullname": "User Fullname 32", "username": "user32", "phone": "02091837269", "position": "manager" },
    { "fullname": "User Fullname 33", "username": "user33", "phone": "02038475612", "position": "staff" },
    { "fullname": "User Fullname 34", "username": "user34", "phone": "02058391021", "position": "customer" },
    { "fullname": "User Fullname 35", "username": "user35", "phone": "02084719239", "position": "admin" },
    { "fullname": "User Fullname 36", "username": "user36", "phone": "02075849389", "position": "manager" },
    { "fullname": "User Fullname 37", "username": "user37", "phone": "02018394722", "position": "staff" },
    { "fullname": "User Fullname 38", "username": "user38", "phone": "02094736283", "position": "customer" },
    { "fullname": "User Fullname 39", "username": "user39", "phone": "02037492837", "position": "admin" },
    { "fullname": "User Fullname 40", "username": "user40", "phone": "02058493729", "position": "manager" },
    { "fullname": "User Fullname 41", "username": "user41", "phone": "02018237464", "position": "staff" },
    { "fullname": "User Fullname 42", "username": "user42", "phone": "02091837268", "position": "customer" },
    { "fullname": "User Fullname 43", "username": "user43", "phone": "02038475611", "position": "admin" },
    { "fullname": "User Fullname 44", "username": "user44", "phone": "02058391028", "position": "manager" },
    { "fullname": "User Fullname 45", "username": "user45", "phone": "02084719230", "position": "staff" },
    { "fullname": "User Fullname 46", "username": "user46", "phone": "02075849380", "position": "customer" },
    { "fullname": "User Fullname 47", "username": "user47", "phone": "02018394728", "position": "admin" },
    { "fullname": "User Fullname 48", "username": "user48", "phone": "02094736286", "position": "manager" },
    { "fullname": "User Fullname 49", "username": "user49", "phone": "02037492836", "position": "staff" },
    { "fullname": "User Fullname 50", "username": "user50", "phone": "02058493721", "position": "customer" }

]