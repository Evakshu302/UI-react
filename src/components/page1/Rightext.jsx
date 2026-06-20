import React from 'react'
import Rightcard from './Rightcard';

const Rightext = (props) => {
    return (
        <div className='h-full w-2/3 p-5 flex flex-nowrap gap-10'>
            {props.users.map((elem, index) => (
                <Rightcard
                    key={index}
                    img={elem.img}
                    tag={elem.tag}
                    number={index + 1}
                />
            ))}
        </div>
    )
}

export default Rightext;