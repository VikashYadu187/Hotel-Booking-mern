import useApi from '../hooks/useApi'
import Title from '../components/Title'
import PageHero from '../components/PageHero'
import SafeImage from '../components/SafeImage'
import StatusMessage from '../components/StatusMessage'
import WhyChooseUs from '../components/WhyChooseUs'
import CallToAction from '../components/CallToAction'

const photo = (id, width) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${width}`
const heroImage = photo('1571896349842-33c89424de2d', 2000)
const storyImage = photo('1566073771259-6a8506099945', 1200)
const missionImage = photo('1582719478250-c89cae4dc85b', 1000)
const visionImage = photo('1520250497591-112f2f40a3f4', 1000)

const statLabels = [
    { key: 'hotels', one: 'Hotel', many: 'Hotels' },
    { key: 'rooms', one: 'Available Room', many: 'Available Rooms' },
    { key: 'destinations', one: 'Destination', many: 'Destinations' },
    { key: 'experiences', one: 'Experience', many: 'Experiences' },
]

const Statement = ({ image, title, text }) => (
    <section className='group rounded-xl overflow-hidden bg-white border border-gray-200 shadow-[0px_4px_4px_rgba(0,0,0,0.05)]'>
        <SafeImage src={image} alt='' loading='lazy' className='w-full aspect-[16/9] object-cover' />
        <div className='p-6 md:p-8'>
            <h2 className='font-playfair text-3xl text-gray-800'>{title}</h2>
            <p className='text-gray-500 mt-3 whitespace-pre-line leading-relaxed'>{text}</p>
        </div>
    </section>
)

const About = () => {

    const { loading, data, error, retry } = useApi('/api/about');

    const about = data?.about;
    // Only counts that exist are shown
    const stats = statLabels.filter(({ key }) => data?.stats[key] > 0);
    const contact = [
        about?.contact?.email && { label: 'Email', value: about.contact.email, href: `mailto:${about.contact.email}` },
        about?.contact?.phone && { label: 'Phone', value: about.contact.phone, href: `tel:${about.contact.phone.replace(/[^\d+]/g, '')}` },
        about?.contact?.address && { label: 'Address', value: about.contact.address },
    ].filter(Boolean);

    return (
        <>
            <PageHero
                image={heroImage}
                label='About QuickStay'
                title={about?.heroTitle || 'Making Every Stay Special'}
                text={about?.introduction} />

            {loading ? (
                <div role='status' aria-label='Loading' className='grid grid-cols-1 lg:grid-cols-2 gap-10 px-4 md:px-16 lg:px-24 xl:px-32 py-20 animate-pulse motion-reduce:animate-none'>
                    <div className='aspect-[4/3] rounded-xl bg-slate-200'></div>
                    <div>
                        <div className='h-10 w-1/2 rounded bg-slate-200'></div>
                        <div className='h-4 w-full rounded bg-slate-200 mt-6'></div>
                        <div className='h-4 w-full rounded bg-slate-200 mt-3'></div>
                        <div className='h-4 w-2/3 rounded bg-slate-200 mt-3'></div>
                    </div>
                </div>
            ) : error ? (
                <div className='px-4 md:px-16 lg:px-24 xl:px-32 py-20'>
                    <StatusMessage isError title="We couldn't load this page" message='Please check your connection and try again.' actionLabel='Try Again' onAction={retry} />
                </div>
            ) : (
                <>
                    <section className='grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 px-4 md:px-16 lg:px-24 xl:px-32 py-20'>
                        <SafeImage src={storyImage} alt='Hotel with an outdoor pool' loading='lazy' className='w-full aspect-[4/3] rounded-xl shadow-lg object-cover' />
                        <div>
                            <h2 className='font-playfair text-4xl md:text-[40px] text-gray-800'>Our Story</h2>
                            <p className='text-gray-500 mt-5 whitespace-pre-line leading-relaxed'>{about.story}</p>
                        </div>
                    </section>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6 px-4 md:px-16 lg:px-24 xl:px-32 pb-20'>
                        <Statement image={missionImage} title='Our Mission' text={about.mission} />
                        <Statement image={visionImage} title='Our Vision' text={about.vision} />
                    </div>

                    <WhyChooseUs benefits={about.benefits} />

                    {stats.length > 0 && (
                        <section className='flex flex-col items-center px-4 md:px-16 lg:px-24 xl:px-32 pt-20'>
                            <Title as='h2' title='QuickStay Today' subTitle='Live figures from our platform.' />
                            <dl className='flex flex-wrap justify-center gap-y-10 w-full mt-12'>
                                {stats.map(({ key, one, many }) => (
                                    <div key={key} className='flex flex-col-reverse items-center text-center w-1/2 md:w-1/4 px-4'>
                                        <dt className='text-sm md:text-base text-gray-500 mt-2'>{data.stats[key] === 1 ? one : many}</dt>
                                        <dd className='font-playfair lining-nums text-5xl text-gray-800'>{data.stats[key].toLocaleString()}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    )}

                    {contact.length > 0 && (
                        <section className='flex flex-col items-center px-4 md:px-16 lg:px-24 xl:px-32 pt-20'>
                            <Title as='h2' title='Get in Touch' subTitle="We'd love to hear from you." />
                            <dl className='flex flex-wrap justify-center gap-x-16 gap-y-6 mt-8'>
                                {contact.map(({ label, value, href }) => (
                                    <div key={label} className='text-center'>
                                        <dt className='text-sm text-gray-500'>{label}</dt>
                                        <dd className='text-gray-800 mt-1 break-words'>{href ? <a href={href} className='hover:underline'>{value}</a> : value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>
                    )}
                </>
            )}

            <CallToAction
                title='Start Your Journey With Us'
                text='Discover hotels, find the right room and make your next stay a special one.'
                label='Discover Hotels'
                to='/rooms' />
        </>
    )
}

export default About
