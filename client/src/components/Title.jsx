import React from 'react'

const Title = ({ title, subTitle, align, font, as }) => {
    const Heading = as || "h1";

    return (
        <div className={`flex flex-col justify-center items-center text-center ${align === "left" && " md:items-start md:text-left"}`}>
            <Heading className={` text-4xl md:text-[40px] ${font || "font-playfair"}`}>{title}</Heading>
            <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-174'>{subTitle}</p>
        </div>
    )
}

export default Title