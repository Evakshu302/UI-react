import React from "react";
import { MoveRight } from "lucide-react";

const Rightcard = (props) => {
    return (
        <div className="relative h-full w-70 overflow-hidden rounded-4xl">
            <img
                className="h-full w-full object-cover"
                src={props.img}
            />

            <div className="absolute inset-0  p-6 flex flex-col justify-between">

                {/* Top Content */}
                <div>
                    <h2 className="text-3xl font-semibold mb-4 bg-white rounded-full h-13 w-12 flex justify-center items-center">{props.number}</h2>

                    <p className=" text-lg leading-normal  mt-50 text-amber-50">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Autem labore quo exercitationem temporibus, recusandae eos.
                    </p>
                </div>

                {/* Bottom Content */}
                <div className="flex items-center gap-1 mt-6">
                    <button className="bg-blue-600 text-white px-6 h-11 rounded-full flex items-center justify-center text-sm font-medium">
                        {props.tag}
                    </button>

                    <button className="bg-blue-600 h-11 w-16 px-2 rounded-full flex items-center justify-center">
                        <MoveRight className="w-4 h-4 text-white" />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Rightcard;