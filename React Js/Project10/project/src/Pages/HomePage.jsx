import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import About from '../Components/About'
import Features from '../Components/Features'
import ProductSliders from '../Components/ProductSliders'
import Testimonial from '../Components/Testimonial'
import Products from '../Components/Products'
import { Link } from 'react-router-dom';

import {getSetting} from "../Redux/ActionCreator/SettingActionCreators"
import {getProduct} from "../Redux/ActionCreator/ProductActionCreators"
import {getMaincategory} from "../Redux/ActionCreator/MaincategoryActionCreators"
import {useDispatch, useSelector} from 'react-redux' 

export default function HomePage() {
    let [settingData, setSettingData] = useState({
          siteName: import.meta.env.VITE_APP_SITE_NAME
        })
      
        let SettingStateData = useSelector(state=> state.SettingStateData)
        let ProductStateData = useSelector(state=> state.ProductStateData)
        let MaincategoryStateData = useSelector(state=> state.MaincategoryStateData)
        let dispatch = useDispatch()
      
        useEffect(()=>{
              (()=>{
                  dispatch(getSetting())
                  if(SettingStateData.length){
                  let item = SettingStateData[0]
                      setSettingData({
                          siteName: item.siteName ? item.siteName : settingData.siteName
                      })
                  }
              })()
        }, [SettingStateData.length])

        useEffect(()=>{
            (()=> dispatch(getProduct()))()
        }, [ProductStateData.length])

        useEffect(()=>{
            (()=> dispatch(getMaincategory()))()
        }, [ProductStateData.length])

  return (
    <>
    <Swiper
    modules={[Navigation, Pagination, Autoplay]}
    spaceBetween={0}
    slidesPerView={1}
    navigation
    pagination={{ clickable: true }}
    autoplay={{ delay: 3000 }}
    loop={true}
    style={{height:550}}
    >
      <SwiperSlide>
        <div className="mb-5">
          <img src="/img/banner1.avif" className='my-banner-image' alt=''/>
        <div className="container py-5">
            <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                    <h5 className="d-inline-block text-light text-uppercase border-bottom border-5"
                        style={{borderColor: "rgba(256, 256, 256, .3) !important"}}>Welcome To {settingData.siteName}</h5>
                    <h1 className="display-1 text-light mb-md-4">Style That Speak Confidence</h1>
                    <div className="pt-2">
                        <Link to='/shop?mc=Male' className="btn btn-light rounded-pill py-md-3 px-md-5 mx-2">Shop Now</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="mb-5">
          <img src="/img/banner2.avif" className='my-banner-image' alt=''/>
        <div className="container py-5">
            <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                    <h5 className="d-inline-block text-dark text-uppercase border-bottom border-5"
                        style={{borderColor: "rgba(256, 256, 256, .3) !important"}}>Welcome To {settingData.siteName}</h5>
                    <h1 className="display-1 text-dark mb-md-4">Where Fashion Meets Elegence</h1>
                    <div className="pt-2">
                        <Link to='/shop?mc=Female' className="btn btn-dark rounded-pill py-md-3 px-md-5 mx-2">Find Doctor</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="mb-5">
          <img src="/img/banner3.avif" className='my-banner-image' alt=''/>
        <div className="container py-5">
            <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                    <h5 className="d-inline-block text-light text-uppercase border-bottom border-5"
                        style={{borderColor: "rgba(256, 256, 256, .3) !important"}}>Welcome To {settingData.siteName}</h5>
                    <h1 className="display-1 text-light mb-md-4">Comfort,Color and Cute Styles</h1>
                    <div className="pt-2">
                        <a to='/shop?mc=Kids' className="btn btn-light rounded-pill py-md-3 px-md-5 mx-2">Find Doctor</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
      </SwiperSlide>
    </Swiper>

  

    <About/>
    {
        MaincategoryStateData.filter(x => x.status).map((item) => {
            let data = ProductStateData.filter(x => x.maincategory === item.name)
            if(data.length)
                return <ProductSliders key={item.id} maincategory={item.name} data={data}/>
        })
    }
    <Features/>
    <Products maincategory={MaincategoryStateData.filter(x=>x.status)} data={ProductStateData.filter(x=> x.status)}/>
    <Testimonial/>
    </>
  )
}

