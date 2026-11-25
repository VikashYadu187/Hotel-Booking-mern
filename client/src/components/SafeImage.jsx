import { useState } from 'react'
import { assets } from '../assets/assets'

// Image that falls back to a neutral placeholder when it is missing or fails to load
const SafeImage = ({ src, alt, className = '', ...props }) => {
    const [failedSrc, setFailedSrc] = useState(null);

    if (!src || failedSrc === src) {
        return (
            <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`flex items-center justify-center bg-slate-100 ${className}`}>
                <img src={assets.locationFilledIcon} alt="" className='w-8 h-8 opacity-30' />
            </div>
        )
    }

    return <img src={src} alt={alt} className={className} onError={() => setFailedSrc(src)} {...props} />
}

export default SafeImage
