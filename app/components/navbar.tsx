'use client'
import { motion } from "framer-motion"
import { HiShoppingCart } from "react-icons/hi";
import { useState } from "react";
import Link from "next/link";
import { useAppSelector } from "@/Redux/hooks";

export default function NavBar() {
    const { items } = useAppSelector(state => state.cart)
    const count = items.length

    return (
        <motion.nav className="w-full p-4 flex justify-between items-center bg-[#C9A24D]/15  border-b-2 border-[#C9A24D] ">
            <a href="/" className="font-papyrus text-[#C9A24D] font-stretch-150% font-bold">Naksh Jewels</a>
            <Link href={'/cart'}>
                <div className="gap-1 inline-flex">
                    {count > 0 && <div className="bg-[#C9A24D] text-white rounded-full h-6 w-6 p-1 text-xs text-center">{count}</div>}
                    <HiShoppingCart className="text-2xl" />
                </div>
            </Link>
        </motion.nav>
    )
}