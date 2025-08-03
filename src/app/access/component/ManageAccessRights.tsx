"use client"
import { Checkbox } from '@/components/ui/checkbox'
import React from 'react'

const ManageAccessRights = () => {
  const [positionSelected, setPositionSelected] = React.useState<any>(positions[0]);
  console.log(positionSelected)
  return (
    <div className=' flex justify-between items-start gap-10'>
      <div className=' w-1/3'>
        {
          positions.map((item) => {
            return (
              <div onClick={() => setPositionSelected(item)} key={item.id} className={`p-3 mb-2 rounded-lg border-s-4 ease-in-out duration-500 ${item.id === positionSelected.id ? 'bg-blue-200  border-[#da251d] dark:bg-sidebar-ring dark:text-sidebar-accent shadow-lg' : ''}`}>
                <p className=' text-lg font-medium'>{item.title}</p>
                <p className=' text-sm italic'>{item.dsc}</p>
                <p className=' text-sm '>{item.user} ຜູ້ໃຊ້</p>
              </div>
            )
          })
        }
      </div>
      <div className=' w-2/3'>
        <div className='w-full flex justify-start border-b-2'>
          <p className=' w-2/5 text-center'>ໂມດູນ</p>
          <p className=' w-1/5 text-center'>ເບິ່ງ</p>
          <p className=' w-1/5 text-center'>ແກ້ໄຂ</p>
          <p className=' w-1/5 text-center'>ເພີ່ມ</p>
          <p className=' w-1/5 text-center'>ລົບ</p>
        </div>
        {
          positionSelected.permission.map((item: any, index: any) => {
            return (
              <div key={index} className='w-full flex justify-start py-4'>
                <p className=' w-2/5 text-center'>{item.dsc}</p>
                <p className=' w-1/5 text-center'>
                  <Checkbox
                    className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
                    checked={item.select} />
                </p>
                <p className=' w-1/5 text-center'>
                  <Checkbox
                    className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
                    checked={item.update} />
                </p>

                <p className=' w-1/5 text-center'>
                  <Checkbox
                    className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
                    checked={item.insert} />
                </p>
                <p className=' w-1/5 text-center'>
                  <Checkbox
                    className="data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white dark:data-[state=checked]:border-blue-700 dark:data-[state=checked]:bg-blue-700"
                    checked={item.delete} />
                </p>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default ManageAccessRights

const positions = [
  {
    id: 1,
    title: "ຜູ້ບໍລິຫານ (Admin)",
    dsc: "ສາມາດເຂົ້າເຖິງທຸກຟັງຊັ້ນຂອງລະບົບ",
    user: 3,
    permission: [
      {
        dsc: "ເບິ່ງພາບລວມຕົວແທນທັງໝົດ (dashboard)",
        select: true,
        update: false,
        insert: false,
        delete: false,
      },
      {
        dsc: "ຈັດການຜູ້ໃຊ້",
        select: true,
        update: true,
        insert: true,
        delete: true,
      },
      {
        dsc: "ຈັດການຂໍ້ຄວາມ",
        select: true,
        update: true,
        insert: true,
        delete: true,
      },
      {
        dsc: "ຈັດການສິດເຂົ້າໃຊ້",
        select: true,
        update: true,
        insert: true,
        delete: true,
      },
      {
        dsc: "ພິມລາຍງານ",
        select: true,
        update: true,
        insert: true,
        delete: true,
      }
    ]

  },
  {
    id: 2,
    title: "ຜູ້ຈັດການ (Manager)",
    dsc: "ສາມາດຈັດການຂໍ້ມູນສ່ວນໃຫຍ່ ແຕ່ບໍ່ສາມາດລຶບຂໍ້ມູນສໍາຄັນໄດ້",
    user: 4,
    permission: [
      {
        dsc: "ເບິ່ງພາບລວມສາຂາຂອງຕົນ (dashboard)",
        select: true,
        update: false,
        insert: false,
        delete: false,
      },
      {
        dsc: "ຈັດການຜູ້ໃຊ້",
        select: true,
        update: true,
        insert: true,
        delete: false,
      },
      {
        dsc: "ຈັດການຂໍ້ຄວາມ",
        select: true,
        update: true,
        insert: true,
        delete: false,
      },
      {
        dsc: "ຈັດການສິດເຂົ້າໃຊ້",
        select: true,
        update: true,
        insert: false,
        delete: false,
      },
      {
        dsc: "ພິມລາຍງານ",
        select: true,
        update: true,
        insert: true,
        delete: true,
      }
    ]
  },
  {
    id: 3,
    title: "ພະນັກງານ (Staff)",
    dsc: "ສາມາດເບິ່ງຂໍ້ມູນ ແລະ ແກ້ໄຂຂໍ້ມູນບາງສ່ວນໄດ້",
    user: 10,
    permission: [
      {
        dsc: "ເບິ່ງພາບລວມຂອງຕົນ (dashboard)",
        select: true,
        update: false,
        insert: false,
        delete: false,
      },
      {
        dsc: "ຈັດການຜູ້ໃຊ້",
        select: true,
        update: false,
        insert: true,
        delete: false,
      },
      {
        dsc: "ຈັດການຂໍ້ຄວາມ",
        select: true,
        update: false,
        insert: true,
        delete: false,
      },
      {
        dsc: "ຈັດການສິດເຂົ້າໃຊ້",
        select: false,
        update: false,
        insert: false,
        delete: false,
      },
      {
        dsc: "ພິມລາຍງານ",
        select: true,
        update: false,
        insert: false,
        delete: false,
      },
      {
        dsc: "ຈອງລົດ",
        select: true,
        update: true,
        insert: true,
        delete: true,
      }
    ]
  },
  {
    id: 4,
    title: "ລູກຄ້າ (Customer)",
    dsc: "ສາມາດເບິ່ງຂໍ້ມູນສ່ວນຕົວ ແລະ ຈອງລົດໄດ້",
    user: 30,
    permission: [
      {
        dsc: "ຂໍ້ມູນສ່ວນຕົວ",
        select: true,
        update: true,
        insert: true,
        delete: true,
      },
      {
        dsc: "ຈອງລົດ",
        select: true,
        update: true,
        insert: true,
        delete: true,
      }
    ]

  }

]