import React from 'react'
import img1 from '../assets/img1.jpg'
import img2 from '../assets/img2.jpg'
import img3 from '../assets/img3.jpg'
import img4 from '../assets/img4.jpg'
import img5 from '../assets/img5.jpg'
import img6 from '../assets/img6.jpg'
import img7 from '../assets/img7.jpg'
import img8 from '../assets/img8.jpg'


const Card = () => {
    const cards = [
        {
            id: 1,
            image:  img1 ,
            title: "title-1",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },

        {
            id: 2,
            image:  img2 ,
            title: "title-2",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },

        {
            id: 3,
            image: img3,
            title: "title-3",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },

        {
            id: 4,
            image:  img4 ,
            title: "title-4",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },

        {
            id: 5,
            image: img5,
            title: "title-5",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },

        {
            id: 6,
            image: img6 ,
            title: "title-6",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },

        {
            id: 7,
            image: img7,
            title: "title-7",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },

        {
            id: 8,
            image: img8 ,
            title: "title-8",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita, labore."

        },
    ]
    return (
        <div className='flex justify-evenly gap-5 items-center flex-wrap '>
            {
                cards.map((card, index) =>
                    <div key={index} className=' h-85 w-75 overflow-hidden rounded-2xl shadow-gray-600 shadow-lg hover:scale-105 duration-300 ease-in-out'>
                    
                        <img src={card.image} alt="" className='h-50 w-75  object-cover hover:scale-110 duration-500 ease-in' />
                        <div className='text-center'>
                            <h1 className='text-center text-2xl font-bold text-pink-500'>{card.title}</h1>
                            <p className='w-auto font-medium font-serif'>{card.description}</p>
                            <button className='shadow-lg bg-pink-300 shadow-gray-700 w-40 h-9 hover:scale-105 duration-300 ease-in-out rounded-2xl cursor-pointer' >learn more.... </button>
                        </div>
                    </div>


                )
            }
        </div>
    )
}

export default Card