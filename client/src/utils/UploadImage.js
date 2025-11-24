import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'

// Upload a single image file and return the Axios response.
// Let callers handle errors via try/catch so UI can react properly.
const uploadImage = async (image) => {
    const formData = new FormData()
    formData.append('image', image)

    const response = await Axios({
        ...SummaryApi.uploadImage,
        data: formData
    })

    return response
}

export default uploadImage
