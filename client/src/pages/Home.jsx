import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import { useSelector } from 'react-redux';
import { valideURLConvert } from '../utils/valideURLConvert';
import { Link, useNavigate } from 'react-router-dom';
import CategoryWiseProductDisplay from '../components/CategoryWiseProductDisplay';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';

const Home = () => {
  const [banners, setBanners] = useState([]);
  const loadingCategory = useSelector(state => state.product.loadingCategory);
  const categoryData = useSelector(state => state.product.allCategory);
  const subCategoryData = useSelector(state => state.product.allSubCategory);
  const navigate = useNavigate();

  const fetchBanners = async () => {
    try {
      const response = await Axios(SummaryApi.getBanners);
      if (response.data.success) {
        setBanners(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch banners", error);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleRedirectProductListpage = (id, cat) => {
    const subcategory = subCategoryData.find(sub =>
      sub.category.some(c => c._id === id)
    );
    if (subcategory) {
      const url = `/${valideURLConvert(cat)}-${id}/${valideURLConvert(subcategory.name)}-${subcategory._id}`;
      navigate(url);
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    rtl: true
  };

  return (
    <section className='bg-white'>
      <div className='w-full'>
        <div className='w-full'>
          <Slider {...settings}>
            {banners.length > 0 ? (
              banners.map(banner => (
                <div key={banner._id} className='w-full h-full max-h-[calc(100vh-80px)]'>
                  <img
                    src={banner.image}
                    className='w-full h-full object-cover'
                    alt={banner.title || 'banner'}
                  />
                </div>
              ))
            ) : (
              <div className={`w-full h-full min-h-48 bg-blue-100 rounded animate-pulse my-2`}></div>
            )}
          </Slider>
        </div>
      </div>
      
      <div className='container mx-auto px-4 my-2 grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10  gap-2'>
        {loadingCategory ? (
          new Array(12).fill(null).map((c, index) => (
            <div key={index + "loadingcategory"} className='bg-white rounded p-4 min-h-36 grid gap-2 shadow animate-pulse'>
              <div className='bg-blue-100 min-h-24 rounded'></div>
              <div className='bg-blue-100 h-8 rounded'></div>
            </div>
          ))
        ) : (
          categoryData.map(cat => (
            <div key={cat._id + "displayCategory"} className='w-full h-full' onClick={() => handleRedirectProductListpage(cat._id, cat.name)}>
              <div>
                <img
                  src={cat.image}
                  className='w-full h-full object-scale-down'
                />
              </div>
            </div>
          ))
        )}
      </div>

      {categoryData?.map(c => (
        <CategoryWiseProductDisplay
          key={c?._id + "CategorywiseProduct"}
          id={c?._id}
          name={c?.name}
        />
      ))}
    </section>
  );
};

export default Home;
