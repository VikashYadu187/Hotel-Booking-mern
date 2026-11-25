import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const CallToAction = ({ title, text, label, to }) => {
    return (
        <section className='px-4 md:px-16 lg:px-24 xl:px-32 py-20'>
            <div className='flex flex-col items-center text-center rounded-2xl bg-gray-900 text-white px-6 py-14 md:py-18'>
                <h2 className='font-playfair text-3xl md:text-[40px] md:leading-12 max-w-2xl'>{title}</h2>
                <p className='text-sm md:text-base text-white/70 mt-3 max-w-xl'>{text}</p>
                <Link to={to} onClick={() => scrollTo(0, 0)} className='group flex items-center gap-2 bg-white text-gray-900 font-medium px-7 py-3 rounded-md mt-8 hover:bg-gray-100 transition-all'>
                    {label}
                    <img src={assets.arrowIcon} alt='' className='w-3.5 group-hover:translate-x-1 transition-all' />
                </Link>
            </div>
        </section>
    )
}

export default CallToAction
