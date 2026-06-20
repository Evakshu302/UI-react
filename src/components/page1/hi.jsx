import React from "react";
import { MoveUpRight } from "lucide-react";
const Rightcard = () => {
    return (
        <div className='h-full w-70 overflow-hidden relative rounded-4xl'>
            <img className='h-full w-full object-cover' src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D"></img>
            <div className='absolute top-0 left-0 h-full w-full bg-amber-300'>
                <h2>1</h2>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem labore quo exercitationem temporibus, recusandae eos.</p>
                <button>Satisfied</button>
                <button>
                    <MoveUpRight className="w-10 h-10" />
                </button>
            </div>

        </div>

    )
}
export default Rightcard;