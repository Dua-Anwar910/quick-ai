import { Image } from 'lucide-react'
import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-hot-toast'

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL

function RemoveBackground() {
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('image', image)

      const { data } = await axios.post(
        '/api/ai/remove-bg',
        formData
      )

      if (data.success) {
        setResult(data.image)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>

      {/* column 1 */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'
      >
        <div className='flex items-center gap-3'>
          <Image className='w-6 text-[#00DA83]' />
          <h1 className='text-xl font-semibold'>Background Remover</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Upload Image</p>

        <input
          type='file'
          accept='image/*'
          onChange={(e) => setImage(e.target.files[0])}
          className='w-full p-2 px-3 mt-2 border rounded-md'
          required
        />

        <button
          disabled={loading}
          className='w-full flex justify-center items-center gap-2 bg-linear-to-r from-[#00DA83] to-[#009BB3] text-white px-4 py-2 mt-6 text-sm rounded-lg'
        >
          {loading ? (
            <span className='w-4 h-4 border-2 border-t-transparent animate-spin rounded-full'></span>
          ) : (
            <Image className='w-5' />
          )}
          Remove Background
        </button>
      </form>

      {/* column 2 */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96'>
        <div className='flex items-center gap-3'>
          <Image className='w-5 h-5 text-[#00DA83]' />
          <h1 className='text-xl font-semibold'>Result</h1>
        </div>

        {!result ? (
          <div className='flex-1 flex justify-center items-center text-gray-400'>
            Upload image to see result
          </div>
        ) : (
          <div className='mt-4'>
            <img src={result} className='rounded w-full' />
            <a
              href={result}
              download
              className='block mt-4 text-center bg-blue-600 text-white py-2 rounded'
            >
              Download Image
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default RemoveBackground
