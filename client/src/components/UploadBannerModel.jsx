import React, { useState } from 'react'
import { IoClose } from "react-icons/io5";
import uploadImage from '../utils/UploadImage';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError';

const UploadBannerModel = ({ close, fetchData }) => {
    const [data, setData] = useState({
        title: "",
        url: "",
        image: ""
    })
    const [loading, setLoading] = useState(false)

    const handleOnChange = (e) => {
        const { name, value } = e.target
        setData((preve) => ({
            ...preve,
            [name]: value
        }))
    }

    const handleUploadBannerImage = async (e) => {
        const file = e.target.files[0]
        if (!file) return

        try {
            const response = await uploadImage(file)
            const imageUrl = response?.data?.data?.url
            if (!imageUrl) {
                toast.error('Failed to upload image')
                return
            }
            setData((preve) => ({
                ...preve,
                image: imageUrl
            }))
        } catch (error) {
            AxiosToastError(error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!data.image) {
            toast.error('Please upload a banner image')
            return
        }

        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.createBanner,
                data: data
            })
            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message)
                close()
                fetchData()
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className='fixed top-0 bottom-0 left-0 right-0 p-4 bg-neutral-800 bg-opacity-60 flex items-center justify-center'>
            <div className='bg-white max-w-4xl w-full p-4 rounded'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-semibold'>Add Banner</h1>
                    <button onClick={close} className='w-fit block ml-auto'>
                        <IoClose size={25} />
                    </button>
                </div>
                <form className='my-3 grid gap-2' onSubmit={handleSubmit}>
                    <div className='grid gap-1'>
                        <label>Title</label>
                        <input
                            type='text'
                            placeholder='Enter banner title'
                            value={data.title}
                            name='title'
                            onChange={handleOnChange}
                            className='bg-blue-50 p-2 border border-blue-100 focus-within:border-primary-200 outline-none rounded'
                        />
                    </div>
                    <div className='grid gap-1'>
                        <label>URL</label>
                        <input
                            type='text'
                            placeholder='Enter banner URL'
                            value={data.url}
                            name='url'
                            onChange={handleOnChange}
                            className='bg-blue-50 p-2 border border-blue-100 focus-within:border-primary-200 outline-none rounded'
                        />
                    </div>
                    <div className='grid gap-1'>
                        <p>Image</p>
                        <div className='flex gap-4 flex-col lg:flex-row items-center'>
                            <div className='border bg-blue-50 h-36 w-full lg:w-36 flex items-center justify-center rounded'>
                                {data.image ? (
                                    <img
                                        alt='banner'
                                        src={data.image}
                                        className='w-full h-full object-scale-down'
                                    />
                                ) : (
                                    <p className='text-sm text-neutral-500'>No Image</p>
                                )}
                            </div>
                            <label htmlFor='uploadBannerImage'>
                                <div className='border-primary-200 hover:bg-primary-100 px-4 py-2 rounded cursor-pointer border font-medium'>
                                    Upload Image
                                </div>
                                <input onChange={handleUploadBannerImage} type='file' id='uploadBannerImage' className='hidden' />
                            </label>
                        </div>
                    </div>
                    <button className='bg-primary-200 hover:bg-primary-100 py-2 font-semibold'>
                        Add Banner
                    </button>
                </form>
            </div>
        </section>
    )
}

export default UploadBannerModel
