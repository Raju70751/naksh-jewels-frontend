'use client'

import Image from 'next/image';

import { motion } from 'framer-motion'
import { BiRupee } from "react-icons/bi";
import { FaMinus, FaPlus } from "react-icons/fa6";
import { LiaOpencart } from "react-icons/lia";
import { useState } from 'react';
import Link from 'next/link';



import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
} from "@/Redux/cartSlice"
import { useAppDispatch, useAppSelector } from "@/Redux/hooks"



export default function CartContainer() {

    const { items } = useAppSelector(state => state.cart)
    const dispatch = useAppDispatch()


    const totalAmount = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )
    const Total = totalAmount + 304

    return (
        <div className="flex  flex-col justify-start items-start p-4  w-full">
            <div className="inline-flex justify-between items-start px-5 w-full">
                <h1 className="font-bold">Shopping Cart</h1>
                <LiaOpencart className='text-4xl bg-white rounded-full p-2' />
            </div>

            <div className="flex flex-col md:flex-row justify-start items-start w-full h-full p-4">
                <ul className="grid grid-cols-4 md:grid-cols-6 gap-2 md:gap-4 w-full">
                    {items.length > 0 ? items.map((e) => {
                        return (
                            <motion.li whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }} transition={{ stiffness: 60, damping: 20, mass: 1.2, type: 'spring' }}
                                className="p-2 w-full md:col-span-2 col-start-1 md:col-span-4 md:col-start-2 h-30 border-1 border-gray-200 p-4 rounded m-2 bg-zinc-50 inline-flex justify-between items-center gap-2" key={e.id}>
                                <div className="inline-flex h-full w-1/3   justify-start items-center">
                                    <img src={e.image} className='rounded w-[50%] h-[90%]' />
                                    <div className="p-2 flex flex-col justify-center items-center h-full gap-2">
                                        <p className="font-bold">{e.name}</p>
                                        <div className="inline-flex justify-start items-center">
                                            <BiRupee className='text-lg' />
                                            <p className="text-md">{e.price.toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="inline-flex justify-center border-1 rounded rounded  items-center">
                                    <button className="h-full w-1/3 bg-[#C9A24D]/30 p-2" onClick={() => dispatch(decreaseQuantity(e.id))} ><FaMinus /></button>
                                    <div className="h-full w-1/3  px-2">{e.quantity}</div>
                                    <button className="h-full w-1/3 bg-[#C9A24D]/30  p-2" onClick={() => dispatch(increaseQuantity(e.id))}><FaPlus /></button>
                                </div>

                                <button className="p-1 bg-[#B08A3E]  rounded text-white font-bold" onClick={() => dispatch(removeFromCart(e.id))}>Remove</button>
                            </motion.li>
                        )
                    }) :
                        <div className="items-center col-span-4 col-start-2 ">
                            <img src="/image.png"
                                alt="No Items in Cart" className="m-2 h-full w-xl" />
                            <Link href='/'>
                                <button className="p-2 bg-[#B08A3E] text-white rounded">Go To Shop</button>
                            </Link>

                        </div>
                    }
                </ul >

                <div className="border-1 rounded min-h-64 w-full md:w-sm p-4 md:col-start-6">
                    <h1 className="font-bold border-b-1 border-offset-4" >Cart Summery</h1>
                    <div className="inline-flex justify-between items-center w-full mt-8 border-zinc-100 border-b-2 pb-4">
                        <p className="text-md font-bold">SubTotal:</p>
                        <div className="inline-flex items-center justify-center">
                            <BiRupee />
                            <p className="text-md">{totalAmount.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="inline-flex justify-between items-center w-full mt-8 border-zinc-100 border-b-2 pb-4">
                        <p className="text-md font-bold">Shipping:</p>
                        <div className="inline-flex items-center justify-center">
                            <BiRupee />
                            <p className="text-md">{totalAmount && 304}</p>
                        </div>
                    </div>
                    <div className="inline-flex justify-between items-center w-full mt-8 border-zinc-100 border-b-2 pb-4">
                        <p className="text-md font-bold">Total:</p>
                        <div className="inline-flex items-center justify-center">
                            <BiRupee />

                            <p className="text-md">{totalAmount && Total.toLocaleString()}</p>
                        </div>
                    </div>
                    <button className="p-2 bg-[#B08A3E] w-full mt-4 rounded text-white font-bold">Checkout</button>
                </div>
            </div >

        </div>
    )
}