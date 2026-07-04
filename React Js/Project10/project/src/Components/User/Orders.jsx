import React, { useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import {ToastContainer, toast} from 'react-toastify'

import { getCheckout } from "../../Redux/ActionCreator/CheckoutActionCreators"
import { getTestimonial,createTestimonial,updateTestimonial } from "../../Redux/ActionCreator/TestimonialActionCreators"

export default function Orders() {
  let dataOptions = {
    message: '',
    star: 5
  }
  
  let [orders, setOrders] = useState([])
  let [reviews, setReviews] = useState([])

  let [option, setOption] = useState("Create")
  let [showModal, setShowModal] = useState(false)

  let [data, setData] = useState(dataOptions)

  let CheckoutStateData = useSelector(state=>state.CheckoutStateData)
  let TestimonialStateData = useSelector(state=>state.TestimonialStateData)
  let dispatch = useDispatch()

  // function setCreateOptions(pid) {            // Remove This Line in Case of Real Backend
  function setCreateOptions(pid, name) {
    setShowModal(true)
    setOption("Create")
    setData({
      ...data,
      user:localStorage.getItem("userid"),
      product: pid,
      userName:localStorage.getItem("name"),    // Remove This Line in Case of Real Backend
      pname: name                               // Remove This Line in Case of Real Backend

    })
  }

  function setUpdateOptions(pid) {
    setShowModal(true)
    setOption("Update")
   
    let item = reviews.find(x=>x.product==pid)
    setData({...data, ...item})
  }

  function getInputData(e) {
    let name = e.target.name                                                      
    let value = name === "star" ? parseInt(e.target.value) : e.target.value   
    setData({ ...data, [name]: value})
  }

  function postData(e){
    e.preventDefault()
    if(option === "Create") {
      dispatch(createTestimonial({ ...data, date: new Date() }))
      setData({ ...dataOptions})
      setShowModal(false)
      toast("Your Review Has Been Submitted")
      setReviews([...reviews,data])
    }
    else {
      let index = reviews.findIndex(x=>x.id===data.id)
      reviews[index] = {...data}
      setReviews(reviews)

      dispatch(updateTestimonial({ ...data, date: new Date() }))
      setData({ ...dataOptions})
      setShowModal(false)
      toast("Your Review Has Been Updated")
    }
  }

  useEffect(()=>{
    (()=>{
      dispatch(getCheckout())
      if (CheckoutStateData.length) {
        setOrders(CheckoutStateData.filter(x => x.user === localStorage.getItem("userid")))
      }
    })()
  },[CheckoutStateData.length])

  useEffect(()=>{
    (()=>{
      dispatch(getTestimonial())
      if (TestimonialStateData.length) {
        setReviews(TestimonialStateData.filter(x => x.user === localStorage.getItem("userid")))
      }
    })()
  },[TestimonialStateData.length])
  return (
    <>
      {
        orders.length?
        orders.map(item => {
          return <div className="mb-3 border-bottom border-primary border-5">
        <div className="table table-responsive">
        <table className='table table-bordered'>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Order Status</th>
              <th>Payment Mode</th>
              <th>Payment Status</th>
              <th>Subtotal</th>
              <th>Shipping</th>
              <th>Total</th>
              <th>Date</th>
            </tr>
          </thead>
           <tbody>
            <tr>
              <td>{item.id}</td>
              <td>{item.orderStatus}</td>
              <td>{item.paymentMode}</td>
              <td>{item.paymentStatus}</td>
              <td>&#8377;{item.subtotal}</td>
              <td>&#8377;{item.shipping}</td>
              <td>&#8377;{item.total}</td>
              <td>{new Date(item.date).toDateString()}</td>
            </tr>
          </tbody>
        </table>
        </div>
        <h5 className='text-center p-2 border border-primary'>Products In This Order</h5>
        <div className='table-responsive'>
          <table className='table table-bordered'>
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Brand</th>
                <th>Color</th>
                <th>Size</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
                <th></th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {item.products?.map((p, index)=>{
                return <tr key={index}>
                <td>
                  <Link to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} target='_blank' rel='noreferrer'>
                  <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p.pic}`} height={50} width={80} alt="" />
                  </Link>
                </td>
                <td>{p.name}</td>
                <td>{p.brand}</td>
                <td>{p.color}</td>
                <td>{p.size}</td>
                <td>&#8377;{p.price}</td>
                <td>{p.qty}</td>
                <td>&#8377;{p.total}</td>
                <td><Link to={`/product/${p.product}`} className='btn btn-sm btn-primary'>Buy Again</Link></td>
                <td>{item.orderStatus==="Delivered"? reviews.find(x=>x.product===p.product) ? <button className='btn btn-sm btn-success' onClick={()=>setUpdateOptions(p.product)}>Update Review</button>: <button className='btn btn-sm btn-primary' onClick={()=>setCreateOptions(p.product, p.name)}>Write Review</button>:null}</td>
              </tr>
              })}
            </tbody>
          </table>
        </div>
        <h5 className='text-center p-2 border border-primary mt-3'>Your Reviews For This Order</h5>
        <div className='table-responsive'>
          <table className='table table-bordered'>
            <thead>
              <tr>
                <th>Product</th>
                <th>Review</th>
                <th>Star</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {reviews.filter(r => item.products?.some(p => p.product === String(r.product))).length ?
                reviews
                  .filter(r => item.products?.some(p => p.product === String(r.product)))
                  .map(r => {
                    return <tr key={r.id}>
                      <td>{r.pname}</td>
                      <td>{r.message}</td>
                      <td>{r.star}</td>
                      <td>{r.date ? new Date(r.date).toDateString() : ''}</td>
                      <td><button className='btn btn-sm btn-primary' onClick={() => setUpdateOptions(r.id)}>Edit</button></td>
                    </tr>
                  })
                :
                <tr>
                  <td colSpan={5} className='text-center'>No Reviews Found</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        </div>
        })
        :
        <div className='text-center card p-5'>
          No Order History Found
          <Link to="/shop" className='btn btn-primary w-25 m-auto mt-3'>Shop Now</Link>
        </div>
      }

      <div className={`modal fade ${showModal?'show d-block':'d-none'}`} id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div className="modal-dialog" style={{minWidth:"70vw"}}>
    <form onSubmit={postData}>
      <div className="modal-content">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalLabel">{option} Review</h1>
        <button type="button" className="btn-close" onClick={()=>setShowModal(false)}></button>
      </div>
      <div className="modal-body">
        <div className="row">
          <div className="col-12 mb-3">
            <label>Message*</label>
            <textarea name='message' onChange={getInputData} value={data.message} className={`form-control border-primary`} required placeholder='Write your review' rows={5}></textarea>
          </div>
          <div className='col-md-6'>
            <label>Star</label>
            <select name="star" onChange={getInputData} value={data.star} className='form-select border-primary'>
              <option>5</option>
              <option>4</option>
              <option>3</option>
              <option>2</option>
              <option>1</option>
            </select>
          </div>
        </div>
      </div>
      <div className="modal-footer">
        <button type="submit" className="btn btn-primary">{option}</button>
      </div>
    </div>
    </form>
  </div>
</div>
<ToastContainer/>
    </>
  )
}
