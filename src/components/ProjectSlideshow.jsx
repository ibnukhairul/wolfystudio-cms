import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

export default function ProjectSlideshow({ images }) {
  const [showSlideshow, setShowSlideshow] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (!images || images.length === 0) {
    return null
  }

  // If only one image, show it without slideshow
  if (images.length === 1) {
    return (
      <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
        <img 
          src={images[0].image_url} 
          alt={images[0].caption || 'Project screenshot'} 
          className="w-full h-full object-cover"
        />
      </div>
    )
  }

  // Multiple images - show slideshow
  return (
    <>
      <div className="relative group">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          effect="fade"
          loop={true}
          className="rounded-xl overflow-hidden h-64 md:h-80"
        >
          {images.map((img, idx) => (
            <SwiperSlide key={img.id}>
              <div className="relative w-full h-full cursor-pointer" onClick={() => {
                setSelectedIndex(idx)
                setShowSlideshow(true)
              }}>
                <img 
                  src={img.image_url} 
                  alt={img.caption || 'Project screenshot'} 
                  className="w-full h-full object-cover"
                />
                {img.caption && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <p className="text-white text-sm">{img.caption}</p>
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        
        {/* Image counter badge */}
        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1 text-xs text-white z-10">
          {images.length} images
        </div>
      </div>
      
      {/* Fullscreen Modal for slideshow */}
      {showSlideshow && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center" onClick={() => setShowSlideshow(false)}>
          <button 
            className="absolute top-5 right-5 text-white text-2xl bg-white/10 rounded-full w-10 h-10 flex items-center justify-center hover:bg-white/20 transition"
            onClick={() => setShowSlideshow(false)}
          >
            ✕
          </button>
          <div className="w-full max-w-5xl px-4" onClick={(e) => e.stopPropagation()}>
            <Swiper
              modules={[Navigation, Pagination, EffectFade]}
              navigation
              pagination={{ clickable: true }}
              effect="fade"
              initialSlide={selectedIndex}
              loop={true}
              className="rounded-xl"
            >
              {images.map((img) => (
                <SwiperSlide key={img.id}>
                  <img 
                    src={img.image_url} 
                    alt={img.caption || 'Project screenshot'} 
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                  {img.caption && (
                    <p className="text-center text-white mt-4">{img.caption}</p>
                  )}
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  )
}