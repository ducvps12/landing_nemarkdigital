import Image from 'next/image'

// Banner image URL - có thể thay bằng ảnh local: '/images/about-banner.jpg'
const BANNER_IMAGE = 'https://images.pexels.com/photos/1766838/pexels-photo-1766838.jpeg'

export default function HeroBanner() {
    return (
        <div className="relative w-full h-screen pt-20 overflow-hidden" data-hero>
            {/* Background Image - Static, no text */}
            <Image
                src={BANNER_IMAGE}
                alt="About Nemark Banner"
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
            />
        </div>
    )
}
