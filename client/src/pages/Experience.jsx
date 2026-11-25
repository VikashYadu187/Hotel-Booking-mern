import { useSearchParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import useApi from '../hooks/useApi'
import Title from '../components/Title'
import PageHero from '../components/PageHero'
import ExperienceCard, { ExperienceCardSkeleton } from '../components/ExperienceCard'
import StatusMessage from '../components/StatusMessage'
import WhyChooseUs from '../components/WhyChooseUs'
import CallToAction from '../components/CallToAction'

const heroImage = 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=2000'

const categories = [
    { name: 'Luxury Stays', slug: 'luxury-stays' },
    { name: 'Mountain Escapes', slug: 'mountain-escapes' },
    { name: 'Beach Getaways', slug: 'beach-getaways' },
    { name: 'Romantic Retreats', slug: 'romantic-retreats' },
    { name: 'Adventure & Nature', slug: 'adventure-and-nature' },
    { name: 'City Experiences', slug: 'city-experiences' },
]

const FEATURED = 'featured'
const ALL = 'all'

const Experience = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    // Unknown values in the address fall back to the featured view
    const requested = searchParams.get('category');
    const selected = requested === ALL || categories.some(({ slug }) => slug === requested) ? requested : FEATURED;

    const url = selected === FEATURED ? '/api/experiences/featured'
        : selected === ALL ? '/api/experiences'
            : `/api/experiences?category=${selected}`;

    const { loading, data, error, retry } = useApi(url);
    const { data: aboutData } = useApi('/api/about');

    const selectFilter = (slug) => {
        setSearchParams(slug === FEATURED ? {} : { category: slug }, { preventScrollReset: true });
    }

    const filters = [{ name: 'Featured', slug: FEATURED }, { name: 'All', slug: ALL }, ...categories];
    const experiences = data?.experiences || [];

    return (
        <>
            <PageHero
                image={heroImage}
                label='Curated Travel Experiences'
                title='Experience the World, One Stay at a Time'
                text='From quiet mountain lakes to glowing city skylines, find the kind of journey that feels like yours, then discover a stay that makes it complete.'>
                <a href='#experiences' className='group inline-flex items-center gap-2 bg-white text-gray-900 font-medium px-7 py-3 rounded-md mt-8 hover:bg-gray-100 transition-all'>
                    Explore Experiences
                    <img src={assets.arrowIcon} alt='' className='w-3.5 group-hover:translate-x-1 transition-all' />
                </a>
            </PageHero>

            <section id='experiences' className='flex flex-col items-center px-4 md:px-16 lg:px-24 xl:px-32 py-20 scroll-mt-10'>
                <Title as='h2' title='Featured Experiences' subTitle='Choose the way you love to travel and explore places worth staying for.' />

                <div role='group' aria-label='Filter experiences by category' className='flex gap-3 md:max-w-full overflow-x-auto [scrollbar-width:none] md:flex-wrap md:justify-center mt-10 pb-2 max-md:-mx-4 max-md:px-4 max-md:self-stretch'>
                    {filters.map(({ name, slug }) => (
                        <button key={slug} onClick={() => selectFilter(slug)} aria-pressed={selected === slug}
                            className={`shrink-0 px-4 py-2 text-sm rounded-full border transition-all cursor-pointer ${selected === slug ? 'bg-gray-900 border-gray-900 text-white' : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
                            {name}
                        </button>
                    ))}
                </div>

                <p role='status' className='sr-only'>
                    {loading ? 'Loading experiences' : error ? '' : `${experiences.length} ${experiences.length === 1 ? 'experience' : 'experiences'} shown`}
                </p>

                <div className='w-full mt-10'>
                    {loading ? (
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {[1, 2, 3].map((key) => <ExperienceCardSkeleton key={key} />)}
                        </div>
                    ) : error ? (
                        <StatusMessage isError title="We couldn't load experiences" message='Please check your connection and try again.' actionLabel='Try Again' onAction={retry} />
                    ) : experiences.length === 0 ? (
                        <StatusMessage
                            title='No experiences here yet'
                            message={selected === FEATURED || selected === ALL ? 'New experiences are on their way. Please check back soon.' : 'There is nothing in this category right now. Try another one.'}
                            actionLabel={selected === ALL ? undefined : 'View All Experiences'}
                            onAction={() => selectFilter(ALL)} />
                    ) : (
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                            {experiences.map((experience) => <ExperienceCard key={experience._id} experience={experience} />)}
                        </div>
                    )}
                </div>
            </section>

            <WhyChooseUs benefits={aboutData?.about.benefits} />

            <CallToAction
                title='Ready for Your Next Stay?'
                text='Explore available rooms, choose your dates and book the stay that fits your journey.'
                label='Explore Hotels'
                to='/rooms' />
        </>
    )
}

export default Experience
