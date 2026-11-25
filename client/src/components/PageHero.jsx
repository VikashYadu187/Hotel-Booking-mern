import SafeImage from './SafeImage'

// Full-width hero for content pages, matching the home page hero
const PageHero = ({ image, label, title, text, children }) => {
    return (
        <section className='relative flex flex-col items-start justify-center min-h-[560px] h-[80vh] max-h-[760px] px-4 md:px-16 lg:px-24 xl:px-32 text-white overflow-hidden bg-gray-900'>
            <SafeImage src={image} alt='' fetchPriority='high' className='absolute inset-0 w-full h-full object-cover' />
            <div className='absolute inset-0 bg-black/50'></div>
            <div className='relative mt-16'>
                <p className='bg-[#49B9FF]/50 px-3.5 py-1 rounded-full w-max text-sm md:text-base'>{label}</p>
                <h1 className='font-playfair text-4xl md:text-[56px] md:leading-[60px] font-bold md:font-extrabold max-w-2xl mt-4 text-balance'>{title}</h1>
                <p className='max-w-xl mt-4 text-sm md:text-base text-white/90'>{text}</p>
                {children}
            </div>
        </section>
    )
}

export default PageHero
