import { useState, useEffect } from 'react'

const ImageGallery = () => {
  // Initial placeholder images with abstract/geometric patterns
  const initialImages = [
    {
      id: 1,
      url: '/images/smart-attendance-dashboard.png.png',
      alt: 'Smart Attendance System Dashboard - SIH 2025 Project'
    },
    {
      id: 2,
      url: '/images/feedfusion-social-media.png.png',
      alt: 'FeedFusion - Modern Social Media Platform'
    },
    {
      id: 3,
      url: '/images/sih certificate.png.png',
      alt: 'Smart India Hackathon 2025 Certificate'
    }
  ]

  const [images, setImages] = useState(initialImages)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedImage, setSelectedImage] = useState(null)

  // Close modal on ESC key press
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape' && selectedImage) {
        setSelectedImage(null)
      }
    }
    
    window.addEventListener('keydown', handleEscKey)
    return () => window.removeEventListener('keydown', handleEscKey)
  }, [selectedImage])

  const handleAddImage = () => {
    const imageUrl = prompt('Enter image URL:')
    if (imageUrl) {
      const newImage = {
        id: images.length + 1,
        url: imageUrl,
        alt: `Image ${images.length + 1}`
      }
      setImages([...images, newImage])
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < images.length - 3) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  // Get visible images (3 at a time)
  const visibleImages = images.slice(currentIndex, currentIndex + 3)

  return (
    <div className="bg-gradient-to-br from-[#1f2937] to-[#111827] rounded-3xl shadow-2xl p-8 md:p-10 border border-purple-500/20 backdrop-blur-xl relative overflow-hidden group hover:border-purple-500/40 transition-all duration-500">
      {/* Glowing corner accent */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl rounded-full -translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-4">
          {/* Question mark icon */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center text-purple-400 text-base font-bold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-110 cursor-pointer border border-purple-500/30">
            ?
          </div>
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 text-2xl font-bold">Gallery</h2>
        </div>
        
        {/* Add Image Button */}
        <button
          onClick={handleAddImage}
          className="px-8 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 text-white rounded-full font-medium text-base transition-all duration-300 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 flex items-center gap-2 border border-purple-500/30 hover:scale-105">
          <span className="text-xl">+</span>
          ADD IMAGE
        </button>
      </div>

      {/* Navigation and Images */}
      <div className="flex items-center gap-4 relative z-10">
        {/* Grid icon button */}
        <button className="w-14 h-14 rounded-full bg-black/40 hover:bg-purple-500/20 flex items-center justify-center transition-all duration-300 flex-shrink-0 border border-purple-500/20 hover:border-purple-500/40 hover:scale-110 group/btn">
          <svg className="w-6 h-6 text-purple-400 group-hover/btn:text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
          </svg>
        </button>

        {/* Left Arrow */}
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 border ${
            currentIndex === 0
              ? 'bg-black/20 text-gray-600 cursor-not-allowed border-gray-700/30'
              : 'bg-black/40 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/30 border-purple-500/20 hover:border-purple-500/40 hover:scale-110'
          }`}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Images */}
        <div className="flex-1 grid grid-cols-3 gap-4">
          {visibleImages.map((image) => (
            <div key={image.id} className="flex flex-col gap-2">
              <div
                onClick={() => setSelectedImage(image)}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg shadow-purple-500/10 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-purple-500/50 relative group/img"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover/img:from-purple-500/20 group-hover/img:to-pink-500/20 transition-all duration-300 z-10"></div>
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300/4A4E54/FFFFFF?text=Image'
                  }}
                />
              </div>
              {/* Caption below thumbnail */}
              <p className="text-gray-400 text-xs text-center px-1 line-clamp-2">{image.alt}</p>
            </div>
          ))}
          
          {/* Fill empty slots if less than 3 images visible */}
          {visibleImages.length < 3 && [...Array(3 - visibleImages.length)].map((_, idx) => (
            <div
              key={`empty-${idx}`}
              className="aspect-square rounded-2xl bg-black/40 flex items-center justify-center border border-purple-500/20"
            >
              <span className="text-gray-600 text-sm">Empty</span>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={currentIndex >= images.length - 3}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 border ${
            currentIndex >= images.length - 3
              ? 'bg-black/20 text-gray-600 cursor-not-allowed border-gray-700/30'
              : 'bg-black/40 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/30 border-purple-500/20 hover:border-purple-500/40 hover:scale-110'
          }`}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Divider line at bottom with gradient */}
      <div className="mt-6 pt-4 relative z-10">
        <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
      </div>

      {/* Image Modal/Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-8 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button - Fixed position at top right */}
          <button
            onClick={() => setSelectedImage(null)}
            className="fixed top-8 right-8 w-12 h-12 rounded-full bg-gradient-to-br from-red-500/80 to-pink-500/80 flex items-center justify-center text-white hover:from-red-600 hover:to-pink-600 transition-all duration-300 border-2 border-white/30 hover:scale-110 z-[60] shadow-2xl"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="relative max-w-5xl w-full animate-scaleIn flex flex-col max-h-[85vh]">
            
            {/* Image container */}
            <div className="bg-gradient-to-br from-[#1f2937] to-[#111827] rounded-2xl overflow-hidden border-2 border-purple-500/30 shadow-2xl shadow-purple-500/20">
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="w-full h-auto object-contain max-h-[80vh]"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ImageGallery
