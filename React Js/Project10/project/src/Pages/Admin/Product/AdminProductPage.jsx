import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'

import $ from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.min.css';

import AdminSidebar from '../../../Components/Admin/AdminSidebar'

import {getProduct, deleteProduct} from "../../../Redux/ActionCreator/ProductActionCreators"
export default function AdminProductPage() {
    let [data, SetData] = useState([])

    let ProductStateData = useSelector(state=> state.ProductStateData)
    let dispatch = useDispatch()
    function deleteRecord(id) {
         if (window.confirm("Are You Sure to Delete That Record")) {
             dispatch(deleteProduct({ id: id }))
                SetData(data.filter(x => x.id !== id))
         }
    }

    useEffect(()=> {
            let time = (() => {
                dispatch(getProduct())
                if(ProductStateData.length)
                    SetData(ProductStateData)
                else 
                    SetData([])
                let time = setTimeout(() => {
                    $('#myTable').DataTable()
                }, 500)
                return time
            })()
            return ()=> clearTimeout(time)
        },[ProductStateData.length])
  return (
    <div className='container-fluid my-3'>
        <div className="row">
            <div className='col-lg-3'>
                <AdminSidebar/>
            </div>
            <div className='col-lg-9'>
                <h5 className='bg-primary text-center p-2 text-light'>Product<Link to="/admin/product/create"><i className='bi bi-plus text-light fs-5 float-end'></i></Link></h5>
                <div className='table table-responsive'>
                <table className='table table-bordered' id='myTable'>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Maincategory</th>
                            <th>Subcategory</th>
                            <th>Brand</th>
                            <th>Color</th>
                            <th>Size</th>
                            <th>Base Price</th>
                            <th>Discount</th>
                            <th>Final Price</th>
                            <th>Stock</th>
                            <th>Stock Quantity</th>
                            <th>Pic</th>
                            <th>Status</th>
                            <th></th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                           data.map((item)=> {
                            return <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.maincategory}</td>
                                <td>{item.subcategory}</td>
                                <td>{item.brand}</td>
                                <td>{item.color.join()}</td>
                                <td>{item.size.join()}</td>
                                <td>&#8377;{item.basePrice}</td>
                                <td>{item.discount}%Off</td>
                                <td>&#8377;{item.finalPrice}</td>
                                <td>{item.stock?"In Stock":"Out Of Stock"}</td>
                                <td>{item.stockQuantity}</td>
                                <td>
                                    <div style={{width:400}}>
                                        {
                                        item.pic?.map((p, index)=> {
                                            return <Link className='m-1' key={index} to={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p}`} target='_blank' rel='noreferrer'>
                                            <img src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${p}`} height={70} width={70} alt="" />
                                            </Link>
                                        })
                                    }
                                    </div>
                                </td>
                                <td>{item.status?"Active":"Inactive"}</td>
                                <td><Link to={`/admin/product/update/${item.id}`} className='btn btn-primary'><i className='bi bi-pencil'></i></Link></td>
                                <td><button className='btn btn-danger' onClick={()=> deleteRecord(item.id)}><i className='bi bi-trash'></i></button></td>
                            </tr>
                           }) 
                        }
                    </tbody>
                </table>
                </div>
            </div>
        </div>
    </div>
  )
}
