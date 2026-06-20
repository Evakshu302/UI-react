import React from 'react'
import { MoveUpRight } from "lucide-react";

const Leftext = () => {
    return (
        <div className='h-full w-1/3 flex flex-col justify-between'>
            <div className='p-9'>
                <h3 className=' text-6xl font-bold'>
                    Prospective <br />
                    customer <br />
                    segmentation
                </h3>
                <p className='mt-6 text-xl font-medium text-gray-700'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Necessitatibus rerum molestias qui neque nulla facilis minima exercitationem iure, quos vero!</p>
            </div>
            <div>
                <MoveUpRight className="w-20 h-20" />
            </div>
        </div>
    )
}
export default Leftext;