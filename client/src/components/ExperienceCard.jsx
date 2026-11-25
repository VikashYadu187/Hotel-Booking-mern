import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import SafeImage from './SafeImage'

const ExperienceCard = ({ experience }) => {
    return (
        <Link to={`/experience/${experience.slug}`} onClick={() => scrollTo(0, 0)} className='group flex flex-col rounded-xl overflow-hidden bg-white border border-gray-200 shadow-[0px_4px_4px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow duration-300'>
            <div className='relative aspect-[4/3] overflow-hidden'>
                <SafeImage src={experience.coverImage} alt={experience.title} loading='lazy' className='w-full h-full object-cover group-hover:scale-105 motion-reduce:group-hover:scale-100 transition-transform duration-500' />
                <p className='px-3 py-1 absolute top-3 left-3 text-xs bg-white text-gray-800 font-medium rounded-full'>{experience.category}</p>
            </div>
            <div className='flex flex-col flex-1 p-5'>
                <div className='flex items-center gap-1 text-sm text-gray-500'>
                    <img src={assets.locationIcon} alt='' />
                    <span>{experience.location}</span>
                </div>
                <h3 className='font-playfair text-2xl text-gray-800 mt-2'>{experience.title}</h3>
                <p className='text-sm text-gray-500 mt-2 mb-5'>{experience.shortDescription}</p>
                <span className='flex items-center gap-2 text-sm font-medium text-gray-800 mt-auto'>
                    Explore Experience
                    <img src={assets.arrowIcon} alt='' className='w-3 group-hover:translate-x-1 transition-all' />
                </span>
            </div>
        </Link>
    )
}

// Same size as a card, so the page does not jump when content arrives
export const ExperienceCardSkeleton = () => (
    <div aria-hidden='true' className='rounded-xl overflow-hidden bg-white border border-gray-200 animate-pulse motion-reduce:animate-none'>
        <div className='aspect-[4/3] bg-slate-200'></div>
        <div className='p-5'>
            <div className='h-4 w-1/2 rounded bg-slate-200'></div>
            <div className='h-6 w-3/4 rounded bg-slate-200 mt-3'></div>
            <div className='h-4 w-full rounded bg-slate-200 mt-3'></div>
            <div className='h-4 w-1/3 rounded bg-slate-200 mt-6'></div>
        </div>
    </div>
)

export default ExperienceCard
