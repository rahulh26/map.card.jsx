import React from 'react'

const Map = () => {
    const fruits=["mango","papaya","orange","grapes","straberry","Litchi","dragon fruit","guava","apple","pomegranate"]
    const number=[1,2,3,4,5,6,7,8,9,10]
  return (
    <>
        <div className='border-2 text-amber-300 justify-center  flex flex-col items-center '>
        {
            fruits.map((fruit,index)=>
                <h1 key={index}>{fruit}</h1>
            )
        }
        </div>

        <div>
            {
                number.map((rahul,index)=>
                <h1 key={index}>{rahul} </h1>
                )
            }
        </div>
    </>
  )

  
}

export default Map