// import { Input } from '@/components/ui/input'
"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { DealerList } from './component/DealerList'

export default function Dealers() {
  const [user, setUser] = React.useState<any>([]);
  const [key, setKey] = React.useState<string>("");

  const { t } = useTranslation();

  React.useEffect(() => {
    setUser(data);
  }, []);
  React.useEffect(() => {
    const users = searchUsers();
    setUser(users);
  }, [key])
  function searchUsers() {
    const lowerKeyword = key.toLowerCase();

    return data.filter(user =>
      user.fullname.toLowerCase().includes(lowerKeyword) ||
      user.address.toLowerCase().includes(lowerKeyword) ||
      user.phone.includes(key)
    );
  }
  return (
    <section className='' suppressHydrationWarning>
      <span className=' text-foreground text-sm underline'>Dealer</span>
      <div className='mt-5 flex justify-items-end items-center gap-3'>
        <Input type="text" value={key} onChange={(e) => setKey(e.target.value)} className=' bg-background' placeholder={t('search')} />
        <Button className='text-white bg-red-500 hover:bg-red-700'>Import</Button>
        <Button className=' text-white bg-green-500 hover:bg-green-700 '>Export</Button>
      </div>
      <div className=' bg-card p-4 mt-5 rounded-lg'>
        <DealerList data={user} />
      </div>
    </section>
  )
}
const data = [
  {
    "fullname": "soulixai vilasit",
    "address": "lukII, salavan, salavan",
    "phone": "02056388013",
    "username": "sou_luk2_salavan",
    "password": "12345678"
  },
  {
    "fullname": "khampheng sounnalath",
    "address": "ban kang, salavan, salavan",
    "phone": "02099881234",
    "username": "kham_kang_salavan",
    "password": "pass1234"
  },
  {
    "fullname": "somsanouk keomany",
    "address": "ban vangkham, salavan, salavan",
    "phone": "02088776655",
    "username": "som_vangkham_sala",
    "password": "qwerty78"
  },
  {
    "fullname": "bounpheng phanthalangsy",
    "address": "ban nakhou, salavan, salavan",
    "phone": "02056473829",
    "username": "boun_nakhou_salavan",
    "password": "admin2025"
  },
  {
    "fullname": "vilayphone manivong",
    "address": "ban houaykong, salavan, salavan",
    "phone": "02099887766",
    "username": "vil_houaykong_sala",
    "password": "salavan01"
  },
  {
    "fullname": "soukphavanh sithideth",
    "address": "lukII, salavan, salavan",
    "phone": "02044332211",
    "username": "soukp_luk2_sala",
    "password": "pass5678"
  },
  {
    "fullname": "phoutthasone phanthavong",
    "address": "ban xaysavang, salavan, salavan",
    "phone": "02099996666",
    "username": "phout_xay_sala",
    "password": "welcome01"
  },
  {
    "fullname": "nangdaly inthavong",
    "address": "ban houaytho, salavan, salavan",
    "phone": "02033221144",
    "username": "nang_houaytho_sala",
    "password": "love2025"
  },
  {
    "fullname": "khamla thongsavanh",
    "address": "ban thapha, salavan, salavan",
    "phone": "02056781234",
    "username": "kham_thapha_sala",
    "password": "secret88"
  },
  {
    "fullname": "chanthala douangmany",
    "address": "ban songkhone, salavan, salavan",
    "phone": "02077665544",
    "username": "chan_songkhone_sala",
    "password": "chan12345"
  }
]
