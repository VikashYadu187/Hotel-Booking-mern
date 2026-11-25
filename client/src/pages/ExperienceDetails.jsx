import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import useApi from '../hooks/useApi'
import SafeImage from '../components/SafeImage'
import StatusMessage from '../components/StatusMessage'
import CallToAction from '../components/CallToAction'

const pageClass = 'pt-28 md:pt-35 px-4 md:px-16 lg:px-24 xl:px-32'

const BackLink = () => (
    <Link to='/experience' onClick={() => scrollTo(0, 0)} className='group inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-all'>
        <img src={assets.arrowIcon} alt='' className='w-3 rotate-180 group-hover:-translate-x-1 transition-all' />
        All Experiences
    </Link>
)

const Gallery = ({ images, title }) => {
    const [selected, setSelected] = useState(0);

    return (
        <div className='flex flex-col lg:flex-row mt-6 gap-4 lg:gap-6'>
            <SafeImage src={images[selected]} alt={title} fetchPriority='high' className={`w-full aspect-[16/10] rounded-xl shadow-lg object-cover ${images.length > 1 ? 'lg:w-2/3' : 'lg:aspect-[21/9]'}`} />
            {images.length > 1 && (
                <div className='flex lg:grid lg:grid-cols-2 lg:auto-rows-max gap-4 lg:w-1/3 p-1 max-lg:overflow-x-auto [scrollbar-width:none]'>
                    {images.map((image, index) => (
                        <button key={image} onClick={() => setSelected(index)} aria-label={`Show photo ${index + 1} of ${images.length}`} aria-pressed={selected === index}
                            className={`shrink-0 max-lg:w-36 rounded-xl overflow-hidden cursor-pointer ${selected === index ? 'outline-3 outline-orange-500' : ''}`}>
                            <SafeImage src={image} alt='' className='w-full aspect-[4/3] object-cover' />
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

const RelatedHotel = ({ hotel, currency }) => (
    <Link to={`/rooms/${hotel.roomId}`} onClick={() => scrollTo(0, 0)} className='group rounded-xl overflow-hidden bg-white border border-gray-200 shadow-[0px_4px_4px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow duration-300'>
        <SafeImage src={hotel.image} alt={hotel.name} loading='lazy' className='w-full aspect-[4/3] object-cover' />
        <div className='p-5'>
            <h3 className='font-playfair text-xl font-medium text-gray-800'>{hotel.name}</h3>
            <div className='flex items-center gap-1 text-sm text-gray-500 mt-1'>
                <img src={assets.locationIcon} alt='' />
                <span>{hotel.address}, {hotel.city}</span>
            </div>
            <div className='flex items-center justify-between gap-3 mt-4'>
                <p className='text-sm text-gray-500'>From <span className='text-xl text-gray-800'>{currency}{hotel.startingPrice}</span>/night</p>
                <span className='px-4 py-2 text-sm font-medium border border-gray-300 rounded group-hover:bg-gray-50 transition-all'>Book Now</span>
            </div>
        </div>
    </Link>
)

const ExperienceDetails = () => {

    const { slug } = useParams();
    const { currency, facilityIcons, navigate } = useAppContext();
    const { loading, data, error, retry } = useApi(`/api/experiences/${encodeURIComponent(slug)}`);

    if (loading) {
        return (
            <div role='status' aria-label='Loading experience' className={`${pageClass} pb-20`}>
                <div className='animate-pulse motion-reduce:animate-none'>
                    <div className='h-4 w-32 rounded bg-slate-200'></div>
                    <div className='h-10 w-2/3 rounded bg-slate-200 mt-5'></div>
                    <div className='w-full aspect-[16/9] lg:aspect-[21/9] rounded-xl bg-slate-200 mt-8'></div>
                    <div className='h-4 w-full rounded bg-slate-200 mt-10'></div>
                    <div className='h-4 w-5/6 rounded bg-slate-200 mt-3'></div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className={`${pageClass} pb-20`}>
                <BackLink />
                <div className='mt-8'>
                    {error.notFound ? (
                        <StatusMessage title='Experience not found' message='It may have been removed or the link may be incorrect.' actionLabel='View All Experiences' onAction={() => navigate('/experience')} />
                    ) : (
                        <StatusMessage isError title="We couldn't load this experience" message='Please check your connection and try again.' actionLabel='Try Again' onAction={retry} />
                    )}
                </div>
            </div>
        )
    }

    const { experience, hotels, facilities } = data;
    const images = [...new Set([experience.coverImage, ...experience.gallery])];

    return (
        <>
            <div className={pageClass}>
                <BackLink />

                <p className='text-xs font-medium text-primary bg-primary/10 rounded-full px-3 py-1 w-max mt-6'>{experience.category}</p>
                <h1 className='text-3xl md:text-[44px] md:leading-13 font-playfair text-gray-800 mt-3'>{experience.title}</h1>
                <div className='flex items-center gap-1 text-gray-500 mt-2'>
                    <img src={assets.locationIcon} alt='' />
                    <span>{experience.location}</span>
                </div>

                <Gallery key={experience._id} images={images} title={experience.title} />

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 mt-14'>
                    <section className='lg:col-span-2'>
                        <h2 className='font-playfair text-3xl text-gray-800'>About This Experience</h2>
                        <p className='text-gray-500 mt-4 whitespace-pre-line leading-relaxed'>{experience.description}</p>

                        {facilities.length > 0 && (
                            <>
                                <h2 className='font-playfair text-2xl text-gray-800 mt-10'>Facilities at Available Stays</h2>
                                <ul className='flex flex-wrap gap-4 mt-4'>
                                    {facilities.map((facility) => (
                                        <li key={facility} className='flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100'>
                                            {facilityIcons[facility] && <img src={facilityIcons[facility]} alt='' className='w-5 h-5' />}
                                            <span className='text-xs'>{facility}</span>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </section>

                    {experience.highlights.length > 0 && (
                        <aside className='border border-gray-200 rounded-xl p-6 h-max'>
                            <h2 className='font-playfair text-2xl text-gray-800'>Highlights</h2>
                            <ul className='mt-4 space-y-3'>
                                {experience.highlights.map((highlight) => (
                                    <li key={highlight} className='flex items-start gap-3 text-sm text-gray-600'>
                                        <img src={assets.starIconFilled} alt='' className='w-4 h-4 mt-0.5' />
                                        {highlight}
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    )}
                </div>

                <section className='mt-16'>
                    <h2 className='font-playfair text-3xl text-gray-800'>Available Hotels</h2>
                    <div className='mt-6'>
                        {hotels.length > 0 ? (
                            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                                {hotels.map((hotel) => <RelatedHotel key={hotel._id} hotel={hotel} currency={currency} />)}
                            </div>
                        ) : (
                            <StatusMessage title='No hotels available right now' message="We don't have an available hotel for this experience yet. Explore our other stays in the meantime." actionLabel='Explore All Hotels' onAction={() => { navigate('/rooms'); scrollTo(0, 0) }} />
                        )}
                    </div>
                </section>
            </div>

            <CallToAction
                title='Find a Stay to Match Your Journey'
                text='Compare rooms, choose your dates and book in a few simple steps.'
                label='Explore Hotels'
                to='/rooms' />
        </>
    )
}

export default ExperienceDetails
