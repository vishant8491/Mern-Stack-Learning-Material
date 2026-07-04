import React, { useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import { getTestimonial } from '../Redux/ActionCreator/TestimonialActionCreators'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
export default function Testimonial({pid}) {
    let TestimonialStateData = useSelector(state=>state.TestimonialStateData)
        let dispatch = useDispatch()
    

    let sliderOptions = {
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 0,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 10,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 20,
            },
        },
        loop: true,
        modules: [Autoplay, Pagination],
        slidesPerView: 3,
        pagination: {
            clickable: true,
        },
        autoplay: {
            delay: 2000,
            disableOnInteraction: false
        }
    }

    function getStar(star) {
        if(star===5)
            return <><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'><i className='bi bi-star-fill text-warning'></i></i></>
        else if(star === 4)
            return <><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star text-warning'></i></>
        else if(star === 3)
            return <><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star text-warning'></i><i className='bi bi-star text-warning'></i></>
        else if(star === 2)
            return <><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star text-warning'></i><i className='bi bi-star text-warning'></i><i className='bi bi-star text-warning'></i></>
        else 
            return <><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star text-warning'></i><i className='bi bi-star-fill text-warning'></i><i className='bi bi-star text-warning'></i><i className='bi bi-star text-warning'></i></>

    }


    useEffect(()=>{
        (()=>{
          dispatch(getTestimonial())
        })()
      },[TestimonialStateData.length])
  return (
    <>
        <div className="container-fluid py-5">
        <div className="container">
            {pid === undefined ?
                <div className="text-center mx-auto mb-5">
                <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">Services</h5>
                <h1>Our Happy Customers</h1>
                <p>ApniShop is a modern and reliable e-commerce platform designed to deliver a seamless shopping experience. With a focus on user-friendly design, secure transactions, and efficient order management, it ensures convenience at every step. Its robust features and performance make it a strong choice for scalable and customer-centric online retail solutions.
                </p>
            </div>: null}
            <div className="row justify-content-center">
                <div className="col-12">
                    <Swiper
                            className='testimonial-swiper'
                            modules={[Navigation, Pagination, Autoplay]}
                            spaceBetween={50}
                            slidesPerView={3}
                            navigation
                            pagination={{ clickable: true }}
                            autoplay={{ delay: 3000 }}
                            loop={true}
                            >
                    <div className="testimonial-carousel">
                        {TestimonialStateData.filter(x=> pid ? String(x.product) === String(pid) : x.star>=4).map(x=>{
                            return <SwiperSlide key={x.id}>
                            <div className="testimonial-item text-center">
                            <div className="position-relative mb-5">
                                <Link className='fs-5' to={`/product/${x.product}`}>{x.pname}</Link>
                                <div className='text-center'>
                                    {getStar(x.star)}
                                </div>
                            </div>
                            <p className="testimonial-message">{x.message}</p>
                            <hr className="w-25 mx-auto"/>
                            <h5>{x.userName}</h5>
                        </div>
                        </SwiperSlide>
                        })}
                    </div>
                    </Swiper>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}
