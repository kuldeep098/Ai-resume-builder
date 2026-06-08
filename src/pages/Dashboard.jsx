import React, { useState, useEffect } from 'react'
import { dummyResumeData } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { FilePenLineIcon, PencilIcon, Plus, TrashIcon, UploadCloud, XIcon } from 'lucide-react'

const Dashboard = () => {

  const colors = ["#9333ea", "#d97706", "#dc2626", "#0284c7", "#16a34a"]
  const [allResumes, setAllResumes] = useState([])
  const [showCreateResume, setShowCreateResume] = useState(false)
  const [showUploadResume, setShowUploadResume] = useState(false)
  const [title, setTitle] = useState('')
  const [resume, setResume] = useState(null)
  const [editResumeId, setEditResumeId] = useState('')

  const navigate = useNavigate()

  const loadAllResumes = async () => {
    setAllResumes(dummyResumeData)
  }

  const createResume = async (event) => {
    event.preventDefault()
    setShowCreateResume(false)
    navigate(`/app/builder/res123`)
  }

  const uploadResume = async (event) => {
    event.preventDefault()
    setShowUploadResume(false)
    navigate(`/app/builder/res123`)
  }

  const editTitle = async (event) => {
    event.preventDefault()
  }

  const deleteResume = async (resumeId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this resume?')
    if (confirmDelete) {
      setAllResumes(prev => prev.filter(resume => resume._id !== resumeId))
    }
  }

  useEffect(() => {
    loadAllResumes()
  }, [])

  return (
    <div className='max-w-7xl mx-auto px-4 py-8'>
      <p className='text-2xl font-medium mb-6 bg-gradient-to-r from-slate-600 to-slate-700 bg-clip-text text-transparent sm:hidden'>Welcome, Joe Doe</p>

      <div className='flex gap-4'>

        {/* Create Resume */}
        <button onClick={() => setShowCreateResume(true)} className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
          <Plus className="size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-indigo-300 to-indigo-500 text-white rounded-full" />
          <p className='text-sm group-hover:text-indigo-600'>Create Resume</p>
        </button>

        {/* Upload Resume */}
        <button onClick={() => setShowUploadResume(true)} className='w-full bg-white sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-300 group hover:border-indigo-500 hover:shadow-lg transition-all duration-300 cursor-pointer'>
          <UploadCloud className="size-11 transition-all duration-300 p-2.5 bg-gradient-to-br from-purple-300 to-purple-500 text-white rounded-full" />
          <p className='text-sm group-hover:text-purple-600'>Upload Existing</p>
        </button>

      </div>

      <hr className='border-slate-300 my-6 sm:w-[305px]' />

      <div className="grid grid-cols-2 sm:flex flex-wrap gap-4">

        {allResumes.map((resume, index) => {
          const baseColor = colors[index % colors.length]
          return (
            <button
              key={resume._id}
              onClick={() => navigate(`/app/builder/${resume._id}`)}
              className='relative w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 border group hover:shadow-lg transition-all duration-300 cursor-pointer'
              style={{ background: `linear-gradient(135deg, ${baseColor} 0%, ${baseColor}10 40%)`, borderColor: baseColor + '40' }}
            >

              <FilePenLineIcon className="size-7" style={{ color: baseColor }} />

              <p className='text-sm px-2 text-center' style={{ color: baseColor }}>
                {resume.title}
              </p>

              <p className='absolute bottom-2 text-[11px] text-slate-400 px-2 text-center'>
                Updated on {new Date(resume.updatedAt).toLocaleDateString()}
              </p>

              <div onClick={(e) => e.stopPropagation()} className='absolute top-1 right-1 hidden group-hover:flex items-center'>

                <TrashIcon
                  onClick={() => deleteResume(resume._id)}
                  className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700"
                />

                <PencilIcon
                  onClick={() => {
                    setEditResumeId(resume._id)
                    setTitle(resume.title)
                  }}
                  className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700"
                />

              </div>

            </button>
          )
        })}

      </div>

      {/* Create Modal */}
      {showCreateResume && (
        <form onSubmit={createResume} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'>
          <div onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
            <h2 className='text-xl font-bold mb-4'>Create a Resume</h2>
            <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 border rounded' required />
            <button className='w-full py-2 bg-green-600 text-white rounded hover:bg-green-700'>Create Resume</button>
            <XIcon className='absolute top-4 right-4 cursor-pointer' onClick={() => setShowCreateResume(false)} />
          </div>
        </form>
      )}

      {/* Upload Modal */}
      {showUploadResume && (
        <form onSubmit={uploadResume} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'>
          <div onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
            <h2 className='text-xl font-bold mb-4'>Upload Resume</h2>

            <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" placeholder='Enter resume title' className='w-full px-4 py-2 mb-4 border rounded' required />

            <label htmlFor="resume-input" className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center cursor-pointer hover:border-green-500">
              <UploadCloud className="size-12 text-gray-400 mb-2" />
              <p className="text-sm text-gray-600">Click to upload resume</p>
              <p className="text-xs text-gray-400">PDF only</p>
              {resume && <p className="text-green-600 text-xs mt-2">{resume.name}</p>}
            </label>

            <input type="file" id="resume-input" accept=".pdf" className="hidden" onChange={(e) => setResume(e.target.files[0])} />

            <button className='w-full py-2 bg-green-600 text-white rounded mt-4'>Upload Resume</button>
            <XIcon className='absolute top-4 right-4 cursor-pointer' onClick={() => setShowUploadResume(false)} />
          </div>
        </form>
      )}

      {/* Edit Modal */}
      {editResumeId && (
        <form onSubmit={editTitle} className='fixed inset-0 bg-black/70 backdrop-blur bg-opacity-50 z-10 flex items-center justify-center'>
          <div onClick={e => e.stopPropagation()} className='relative bg-slate-50 border shadow-md rounded-lg w-full max-w-sm p-6'>
            <h2 className='text-xl font-bold mb-4'>Edit Resume Title</h2>
            <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" className='w-full px-4 py-2 mb-4 border rounded' required />
            <button className='w-full py-2 bg-green-600 text-white rounded'>Update</button>
            <XIcon className='absolute top-4 right-4 cursor-pointer' onClick={() => setEditResumeId('')} />
          </div>
        </form>
      )}

    </div>
  )
}

export default Dashboard
