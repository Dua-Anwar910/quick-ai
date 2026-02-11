import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets/assets'

const Hero = () => {

  const navigate = useNavigate()

  return (
    <div
      className="px-4 sm:px-20 xl:px-32 relative inline-flex flex-col w-full
      justify-center min-h-screen
      bg-linear-to-br from-blue-50 via-white to-blue-100"
    >

      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl
        font-semibold mx-auto leading-[1.2] text-gray-900">
          Remove Image Backgrounds <br />
          with <span className="text-blue-600">AI Precision</span>
        </h1>

        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
  Create high-quality <span className="text-blue-600 font-medium">articles</span>, generate
  engaging <span className="text-blue-600 font-medium">blog titles</span>, and remove image
  backgrounds using our powerful AI tools — fast, clean, and professional results every time.
</p>

      </div>

      {/* CTA Button */}
      <div className="flex justify-center">
        <button
          onClick={() => navigate('/ai')}
          className="px-10 py-3 rounded-xl
          bg-blue-600 text-white font-medium text-lg
          hover:bg-blue-700 transition"
        >
          Start Creating
        </button>
      </div>

      <div className="flex items-center gap-3 mt-10 mx-auto text-gray-500 text-sm">
        <img src={assets.user_group} alt="users" className="h-8" />
        Trusted by 10k+ users
      </div>

    </div>
  )
}

export default Hero
