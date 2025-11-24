import React, { useEffect, useState } from 'react'
import UploadBannerModel from '../components/UploadBannerModel'
import Loading from '../components/Loading'
import NoData from '../components/NoData'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import CofirmBox from '../components/CofirmBox'
import toast from 'react-hot-toast'
import AxiosToastError from '../utils/AxiosToastError'

const BannerAdmin = () => {
    const [openUploadBanner, setOpenUploadBanner] = useState(false)
    const [loading, setLoading] = useState(false)
    const [bannerData, setBannerData] = useState([])
    const [openConfirmBoxDelete, setOpenConfirmBoxDelete] = useState(false)
    const [deleteBanner, setDeleteBanner] = useState({
        _id: ""
    })

    const fetchBanners = async () => {
        try {
            setLoading(true)
            const response = await Axios({
                ...SummaryApi.getBanners
            })
            const { data: responseData } = response

            if (responseData.success) {
                setBannerData(responseData.data)
            }
        } catch (error) {
            AxiosToastError(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBanners()
    }, [])

    const handleDeleteBanner = async () => {
        try {
            const response = await Axios({
                url: `${SummaryApi.deleteBanner.url}/${deleteBanner._id}`,
                method: SummaryApi.deleteBanner.method,
            })

            const { data: responseData } = response

            if (responseData.success) {
                toast.success(responseData.message)
                fetchBanners()
                setOpenConfirmBoxDelete(false)
            }
        } catch (error) {
            AxiosToastError(error)
        }
    }

    return (
        <section className=''>
            <div className='p-2 bg-white shadow-md flex items-center justify-between'>
                <h2 className='font-semibold'>Banners</h2>
                <button onClick={() => setOpenUploadBanner(true)} className='text-sm border border-primary-200 hover:bg-primary-200 px-3 py-1 rounded'>Add Banner</button>
            </div>
            {
                !bannerData.length && !loading && (
                    <NoData />
                )
            }

            <div className='p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                {
                    bannerData.map((banner) => (
                        <div className='rounded shadow-md' key={banner._id}>
                            <img
                                alt={banner.title || 'banner'}
                                src={banner.image}
                                className='w-full h-48 object-cover'
                            />
                            <div className='p-2'>
                                <h3 className='font-semibold'>{banner.title}</h3>
                                {banner.url && <a href={banner.url} target="_blank" rel="noopener noreferrer" className='text-blue-500 hover:underline'>Link</a>}
                                <div className='flex justify-end mt-2'>
                                    <button onClick={() => {
                                        setOpenConfirmBoxDelete(true)
                                        setDeleteBanner(banner)
                                    }} className='bg-red-100 hover:bg-red-200 text-red-600 font-medium py-1 px-3 rounded'>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>

            {
                loading && (
                    <Loading />
                )
            }

            {
                openUploadBanner && (
                    <UploadBannerModel fetchData={fetchBanners} close={() => setOpenUploadBanner(false)} />
                )
            }

            {
                openConfirmBoxDelete && (
                    <CofirmBox close={() => setOpenConfirmBoxDelete(false)} cancel={() => setOpenConfirmBoxDelete(false)} confirm={handleDeleteBanner} />
                )
            }
        </section>
    )
}

export default BannerAdmin
