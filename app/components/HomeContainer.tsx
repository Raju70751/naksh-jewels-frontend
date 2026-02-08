'use client'
import { motion } from 'framer-motion'
import { GrFormSearch } from "react-icons/gr";
import { BiRupee } from "react-icons/bi";
import { useState, useEffect } from 'react';

import { addToCart } from "@/Redux/cartSlice"
import { useAppDispatch } from "@/Redux/hooks"
import { products } from "@/Redux/product"


type Product = {
    id: string
    name: string
    price: number
    image: string
}



export default function HomePage() {
    const [isLoading, setisLoading] = useState(false)
    const [input, setInput] = useState('')
    const [filteredList, setFilteredList] = useState<Product[]>(products)

    const dispatch = useAppDispatch()

    useEffect(() => {
        setisLoading(true)
        const word = input.trim().toLowerCase()
        
        if (word.length === 0) {
            setisLoading(false)
            setFilteredList(products)
            return
        }

        const result = products.filter(item =>
            item.name.toLowerCase().includes(word)
        )

        setFilteredList(result)
        setisLoading(false)

    }, [input])



    return (
        <div className="flex flex-col justify-start items-start w-full h-full p-4">
            <h1 className="text-md self-start font-bold">Featured Products</h1>
            <div className="inline-flex border-1 self-end rounded items-center gap-2 p-2 ">
                <input type='search' placeholder='Search Here...' className="p2 outline-none text-[#2B2B2B]" onChange={(e) => setInput(e.target.value)} />
                <GrFormSearch />
            </div>
            {
                isLoading ? <div className="text-center">
                    Loading....
                </div>
                    :
                    <ul className='grid grid-cols-1 md:grid-cols-4 gap-4 w-full'>
                        {filteredList.map((e) => {
                            return (
                                <motion.li whileHover={{ scale: 1.05 }}
                                    initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.3 }} transition={{ stiffness: 60, damping: 20, mass: 1.2, type: 'spring' }}
                                    className="p-1 h-90 w-full border-1 border-gray-200 rounded m-2 bg-zinc-50 flex flex-col justify-start items-center gap-2" key={e.id}>
                                    <img src={e.image} className='rounded w-[80%] h-[50%]' />
                                    <div className="p-2 flex flex-col justify-center items-center h-full gap-2 w-full">
                                        <p className="font-bold">{e.name}</p>
                                        <div className="inline-flex justify-start items-center">
                                            <BiRupee className='text-lg' />
                                            <p className="text-md">{e.price.toLocaleString()}</p>
                                        </div>
                                        <button className="p-1 bg-[#B08A3E] rounded text-white font-bold" onClick={() => dispatch(addToCart(e))}>Add To Cart</button>
                                    </div>

                                </motion.li>
                            )
                        })}
                    </ul>
            }

        </div >
    )
}