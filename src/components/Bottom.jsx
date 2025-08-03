import React, { useEffect, useRef, useState } from 'react';
import Container from './Container';
import { HiOutlineBars3BottomLeft } from 'react-icons/hi2';
import { FcSearch } from 'react-icons/fc';
import { FaCartPlus, FaHospitalUser } from 'react-icons/fa';
import { MdArrowDropDownCircle } from 'react-icons/md';

const Bottom = () => {
    let [Category, setCategory] = useState(false)
    let cateRef = useRef()

    useEffect(()=>{
        document.addEventListener("click",(e)=>{
        if(cateRef.current.contains(e.target)){
            setCategory(!Category)
        }else{
            setCategory(false)
        }
    })
    },[Category])

    return (
        <div className="py-3 bg-amber-50">
            <Container>
                <div className="flex relative" >

                    <div className="w-1/4 flex items-center" ref={cateRef} >
                    <HiOutlineBars3BottomLeft className='text-[25px]'/>
                    <h4 className='pl-2 text-[25px]'>Shop by Category</h4>
                    </div>

                        {Category &&
                    <div className="absolute top-15 w-[300px] left-0 bg-black text-[rgba(255,255,255,0.7)]">
                        <ul className=''>
                            <li className='pl-3 hover:pl-8 hover:text-white duration-300 ease-in-out py-3'><a href="#">Accesories</a></li>
                            <li className='pl-3 hover:pl-8 hover:text-white duration-300 ease-in-out py-3'><a href="#">Furniture</a></li>
                            <li className='pl-3 hover:pl-8 hover:text-white duration-300 ease-in-out py-3'><a href="#">Electronics</a></li>
                            <li className='pl-3 hover:pl-8 hover:text-white duration-300 ease-in-out py-3'><a href="#">Cloths</a></li>
                            <li className='pl-3 hover:pl-8 hover:text-white duration-300 ease-in-out py-3'><a href="#">Home Applience</a></li>
                        </ul>
                    </div>
                    }
                    <div className="w-2/4 relative">
                    <input className=' font-bold bg-white w-full py-3 pl-5 text-[25px]' type="search" placeholder='Search....' />
                    <FcSearch className=' absolute top-[50%] translate-[-50%] text-[25px] right-5'/>
                    </div>

                    <div className="w-1/4 justify-end flex items-center text-[25px]">
                    <div className=" flex gap-2">
                        <FaHospitalUser />
                        <MdArrowDropDownCircle />
                    </div>
                    <div className="pl-7">
                        <FaCartPlus />
                    </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default Bottom;
