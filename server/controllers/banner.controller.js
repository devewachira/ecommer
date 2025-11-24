import BannerModel from '../models/banner.model.js'

export async function createBannerController(request, response) {
    try {
        const { image, title, url } = request.body

        if (!image) {
            return response.status(400).json({
                message: "Image is required",
                error: true,
                success: false
            })
        }

        const payload = {
            image,
            title,
            url
        }

        const newBanner = new BannerModel(payload)
        const saveBanner = await newBanner.save()

        return response.status(201).json({
            message: "Banner created successfully",
            error: false,
            success: true,
            data: saveBanner
        })

    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function getBannersController(request, response) {
    try {
        const banners = await BannerModel.find().sort({ createdAt: -1 })

        return response.json({
            message: "All banners",
            error: false,
            success: true,
            data: banners
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export async function deleteBannerController(request, response) {
    try {
        const { id } = request.params

        const deletedBanner = await BannerModel.findByIdAndDelete(id)

        if (!deletedBanner) {
            return response.status(404).json({
                message: "Banner not found",
                error: true,
                success: false
            })
        }

        return response.json({
            message: "Banner deleted successfully",
            error: false,
            success: true,
            data: deletedBanner
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}
