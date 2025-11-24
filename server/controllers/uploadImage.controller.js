const uploadImageController = async (request, response) => {
    try {
        const file = request.file

        if (!file) {
            return response.status(400).json({
                message: 'No file uploaded',
                error: true,
                success: false
            })
        }

        // File is already stored on disk by multer under public/assets
        // Build a URL that the frontend can use directly in <img src="..." />
        const baseUrl = `${request.protocol}://${request.get('host')}`
        const imageUrl = `${baseUrl}/assets/${file.filename}`

        return response.json({
            message: 'Upload done',
            data: { url: imageUrl },
            success: true,
            error: false
        })
    } catch (error) {
        return response.status(500).json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

export default uploadImageController
