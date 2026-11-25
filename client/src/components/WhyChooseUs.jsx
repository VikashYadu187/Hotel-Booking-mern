import Title from './Title'
import { assets } from '../assets/assets'

const icons = {
    home: assets.homeIcon,
    badge: assets.badgeIcon,
    location: assets.locationFilledIcon,
    heart: assets.heartIcon,
    calendar: assets.calenderIcon,
    guests: assets.guestsIcon,
}

const WhyChooseUs = ({ benefits }) => {
    if (!benefits?.length) return null;

    return (
        <section className='flex flex-col items-center px-4 md:px-16 lg:px-24 xl:px-32 py-20 bg-slate-50'>
            <Title as='h2' title='Why Choose Us' subTitle='Everything you need to find the right stay and book it with confidence.' />
            <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-12'>
                {benefits.map((benefit) => (
                    <li key={benefit.title} className='bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-300'>
                        <div className='flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10'>
                            <img src={icons[benefit.icon] || assets.badgeIcon} alt='' className='w-5.5 h-5.5' />
                        </div>
                        <h3 className='font-playfair text-xl text-gray-800 mt-5'>{benefit.title}</h3>
                        <p className='text-sm text-gray-500 mt-2'>{benefit.description}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default WhyChooseUs
