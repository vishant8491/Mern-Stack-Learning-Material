import React, { useEffect } from 'react'

import {getFeature} from "../Redux/ActionCreator/FeatureActionCreators"
import { useDispatch, useSelector } from 'react-redux'

export default function Features() {
let FeatureStateData = useSelector(state => state.FeatureStateData)
let dispatch = useDispatch()

useEffect(()=>{
    (()=>dispatch(getFeature()))()
},[FeatureStateData.length])
  return (
    <>
        <div className="container-fluid py-5">
        <div className="container">
            <div className="text-center mx-auto mb-5">
                <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">Services</h5>
                <h1>Our Features - Designed for a Better Shopping Experience</h1>
                <p>We focus on delivering convenience, quality, and trust in every order. From secure 
                    payment options and fast delivery to easy returns and customer support, our platform is built
                    to make online shopping simple and reliable, we offer a wide product range, verified sellers, affordable pricing, 
                    and real-time order-tracking to ensure complete customer satisfaction. 
                </p>
            </div>
            <div className="row g-5">
                {
                    FeatureStateData.filter(x => x.status).map(item => {
                        return <div className="col-lg-4 col-md-6" key={item.id}>
                        <div
                        className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
                        <div className="service-icon mb-4">
                            <span className='text-light fs-1' dangerouslySetInnerHTML={{__html:item.icon}}/>
                        </div>
                        <h4 className="mb-3">{item.name}</h4>
                        <p className="m-0">{item.shortDescription}</p>
                    </div>
                </div>
                    })
                }               
            </div>
        </div>
    </div>
    </>
  )
}
