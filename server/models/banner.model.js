import mongoose from 'mongoose'

const bannerSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: false
    },
    url: {
        type: String,
        required: false
    }
}, {
    timestamps: true
})

const BannerModel = mongoose.model('Banner', bannerSchema)

export default BannerModel
