import React, { useEffect, useRef, useState } from 'react'
import AdminSidebar from '../../../Components/Admin/AdminSidebar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FormValidator from '../../../Validators/FormValidator'
import ImageValidator from '../../../Validators/ImageValidator'
import { useDispatch, useSelector } from 'react-redux'

import {getProduct, updateProduct} from '../../../Redux/ActionCreator/ProductActionCreators'
import { getMaincategory} from '../../../Redux/ActionCreator/MaincategoryActionCreators'
import { getSubcategory} from '../../../Redux/ActionCreator/SubcategoryActionCreators'
import { getBrand} from '../../../Redux/ActionCreator/BrandActionCreators'

let colors = ["White","Black", "Blue", "Red", "Green", "Yellow", "Pink", "Navy","Gray","Orange","Lavender","N/A"]
let sizes = ["XXXL", "XXL", "XL", "L", "M", "SM", "XS", "NB", "26", "28", "30", "32", "34", "36", "38", "40", "42", "N/A"]
var rte;

export default function AdminProductUpdatePage() {
    let refdiv = useRef(null)
    let {id} = useParams()
    let [flag, setFlag] = useState(false)
    let [data, setData] = useState({
        name: '',
        maincategory: '',
        subcategory: '',
        brand: '',
        color: [],
        size: [],
        basePrice: 0,
        discount: 0,
        finalPrice: 0,
        stock: true,
        stockQuantity: 0,
        pic: [],
        status: true,
    })

    let [errorMessage, setErrorMessage] = useState({
        name: '',
        color: '',
        size: '',
        basePrice: '',
        discount: '',
        stockQuantity: '',
        pic: ''
    })

    let [show, setShow] = useState(false)

    let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
    let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
    let BrandStateData = useSelector(state => state.BrandStateData)
    let ProductStateData = useSelector(state => state.ProductStateData)

    let dispatch = useDispatch()

    let navigate = useNavigate()

    function getInputData(e) {
        let name = e.target.name
        let value = name === "pic" ? data.pic.concat(Array.from(e.target.files).map(x=> "product/" + x.name)) : e.target.value
        // let value = name === "pic" ? e.target.files[0] : e.target.value          // In case or real backend
        // let value = e.target.files[0]          // In case or real backend
        setData({ ...data, [name]: name === "status" || name==="stock" ? (value === "1" ? true : false) : value})
        setErrorMessage({ ...errorMessage, [name]: name ==="pic"? ImageValidator(e) : FormValidator(e) })
    }

    function getCheckboxData(key, value){
        let arr = key === "color"?data.color:data.size

        if(arr.includes(value))
            arr = arr.filter(x => x !== value)
        else
            arr.push(value)

        setErrorMessage({ ...errorMessage,[key]:arr.length?"":`Please Select Atleast one ${key}`})
        setData({ ...data,[key]:arr})
    }

    function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x => x !== "")
        if (error) {
            setShow(true)
            return
        }
        else{
            let bp = parseInt(data.basePrice)
            let d = parseInt(data.discount)
            let fp = parseInt(bp-bp*d/100)
            let sc = parseInt(data.stockQuantity)
        dispatch(updateProduct({
            ...data,
            maincategory:data.maincategory?data.maincategory : MaincategoryStateData[0].name,
            subcategory: data.subcategory?data.subcategory : SubcategoryStateData[0].name,
            brand: data.brand? data.brand : BrandStateData[0].name,
            basePrice: bp,
            discount: d,
            finalPrice: fp,
            stockQuantity: sc,
            description: rte.getHTMLCode()
        }))

        // let formData = new FormData()
        // formData.append("name",data.name)
        // formData.append("maincategory",data.maincategory ? data.maincategory : MaincategoryStateData[0].name)
        // formData.append("subcategory",data.subcategory ? data.subcategory : SubcategoryStateData[0].name)
        // formData.append("brand",data.brand ? data.brand : BrandStateData[0].name)
        // formData.append("color",data.color)
        // formData.append("size",data.size)
        // formData.append("basePrice",data.bp)
        // formData.append("discount",data.d)
        // formData.append("finalPrice",data.fp)
        // formData.append("stock",data.stock)
        // formData.append("stockQuantity",data.sc)
        // formData.append("description",rte.getHTMLCode())
        // formData.append("pic",data.pic)
        // formData.append("status",data.status)
        // dispatch(updateProduct(formData))
        
        navigate('/admin/product')
    }
    }

    useEffect(()=> {
        
    },[])


    useEffect(()=> {
        ( () => {
            dispatch(getMaincategory())
        })()
    },[MaincategoryStateData.length])
    useEffect(()=> {
        ( () => {
            dispatch(getSubcategory())
        })()
    },[SubcategoryStateData.length])
    useEffect(()=> {
        ( () => {
            dispatch(getBrand())
        })()
    },[BrandStateData.length])

    useEffect(() => {
        (() => {
            dispatch(getProduct())
            rte = new window.RichTextEditor(refdiv.current);
            if(ProductStateData.length){
                let item = ProductStateData.find(x=> x.id===id)
                if(item){
                    setData({...data,...item})
                    rte.setHTMLCode(item.description)
                }
                else
                    navigate("/admin/product")
            }
        })()
    },[ProductStateData.length])
    return (
        <div className='container-fluid my-3'>
            <div className="row">
                <div className='col-lg-3'>
                    <AdminSidebar />
                </div>
                <div className='col-lg-9'>
                    <h5 className='bg-primary text-center p-2 text-light'>Update Product<Link to="/admin/product"><i className='bi bi-arrow-left text-light fs-5 float-end'></i></Link></h5>
                    <form onSubmit={postData}>
                        <div className='row'>
                            <div className='col-12 mb-3'>
                                <label>Name*</label>
                                <input type="text" name='name' value={data.name} onChange={getInputData} placeholder='Product Name' className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.name ? <p className='text-danger'>{errorMessage.name}</p> : null}
                            </div>

                            <div className='col-md-3 mb-3'>
                                <label>Maincategory*</label>
                                <select name="maincategory" value={data.maincategory} onChange={getInputData} className='form-select border-primary'>
                                    {
                                        MaincategoryStateData.filter(x=>x.status).map(item=>{
                                            return <option key={item.id}>{item.name}</option>
                                            // return <option key={item.id}>{item.name}</option>
                                        })
                                    }
                                </select>
                            </div>

                            <div className='col-md-3 mb-3'>
                                <label>Subcategory*</label>
                                <select name="subcategory" value={data.subcategory} onChange={getInputData} className='form-select border-primary'>
                                    {
                                        SubcategoryStateData.filter(x=>x.status).map(item=>{
                                            return <option key={item.id}>{item.name}</option>
                                            // return <option key={item.id}>{item.name}</option>
                                        })
                                    }
                                </select>
                            </div>

                            <div className='col-md-3 mb-3'>
                                <label>Brand*</label>
                                <select name="brand" value={data.brand} onChange={getInputData} className='form-select border-primary'>
                                    {
                                        BrandStateData.filter(x=>x.status).map(item=>{
                                            return <option key={item.id}>{item.name}</option>
                                            // return <option key={item.id}>{item.name}</option>
                                        })
                                    }
                                </select>
                            </div>

                            <div className='col-md-3 mb-3'>
                                <label>Stock*</label>
                                <select name="stock" value={data.stock} onChange={getInputData} className='form-select border-primary'>
                                    <option value="1">In Stock</option>
                                    <option value="0">Out Of Stock</option>
                                </select>
                            </div>

                            <div className='col-12 mb-3'>
                                    <label>Color*</label>
                                    <div className='row border border-primary p-2 m-1 rounded'>
                                        {colors.map((item,index)=>{
                                            return <div key={index} className='mb-3 col-xl-2 col-lg-3 col-md-4 col-6'>
                                                <input type="checkbox" onChange={()=> getCheckboxData('color',item)} checked={data.color.includes(item)} name={item}/>
                                                <label className='ms-2'>{item}</label>
                                            </div>
                                        })}
                                    </div>
                                    {show && errorMessage.color ? <p className='text-danger text-capitalize'>{errorMessage.color}</p> : null}
                            </div>

                            <div className='col-12 mb-3'>
                                    <label>Size*</label>
                                    <div className='row border border-primary p-2 m-1 rounded'>
                                        {sizes.map((item,index)=>{
                                            return <div key={index} className='mb-3 col-xl-2 col-lg-3 col-md-4 col-6'>
                                                <input type="checkbox" onChange={()=> getCheckboxData('size',item)} checked={data.size.includes(item)} name={item}/>
                                                <label className='ms-2'>{item}</label>
                                            </div>
                                        })}
                                    </div>
                                    {show && errorMessage.size ? <p className='text-danger text-capitalize'>{errorMessage.size}</p> : null}
                            </div>

                            <div className='col-md-6 mb-3'>
                                <label>Base Price*</label>
                                <input type="number" name='basePrice' value={data.basePrice} onChange={getInputData} placeholder='Product basePrice' className={`form-control ${show && errorMessage.basePrice ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.basePrice ? <p className='text-danger'>{errorMessage.basePrice}</p> : null}
                            </div>

                            <div className='col-md-6 mb-3'>
                                <label>Discount*</label>
                                <input type="number" name='discount' value={data.discount} onChange={getInputData} placeholder='Discount' className={`form-control ${show && errorMessage.discount ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.discount ? <p className='text-danger'>{errorMessage.discount}</p> : null}
                            </div>

                            <div className='col-12 mb-3'>
                                    <label>Description*</label>
                                    <div ref={refdiv} onChange={getInputData} className='border border-primary'></div>
                            </div>

                            <div className='col-lg-6 mb-3'>
                                <label>Stock Quantity*</label>
                                <input type="number" name='stockQuantity' value={data.stockQuantity} onChange={getInputData} placeholder='Stock Quantity' className={`form-control ${show && errorMessage.stockQuantity ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.stockQuantity ? <p className='text-danger'>{errorMessage.stockQuantity}</p> : null}
                            </div>

                            <div className='col-lg-6 mb-3'>
                                <label>Status*</label>
                                <select name="status" value={data.status ? "1" : "0"} onChange={getInputData} className='form-select border-primary'>
                                    <option value="1">Active</option>
                                    <option value="2">Inactive</option>
                                </select>
                            </div>

                            <div className='col-lg-6 mb-3'>
                                <label>Pic</label>
                                <input type="file" name='pic' multiple onChange={getInputData} className={`form-control ${show && errorMessage.pic ? 'border-danger' : 'border-primary'}`} />
                                {show && errorMessage.pic ? errorMessage.pic?.split(".").map((err, index)=>{
                                    return <p className='text-danger' key={index}>{err}</p>
                                })  : null}
                            </div>

                            <div className='col-lg-6 mb-3'>
                                <label>Old Pic(Click On Image To Remove)</label>
                                <div>
                                    {
                                        data.pic?.map((item, index)=>{
                                            return <img key={index} onClick={() => {
                                                data.pic.splice(index, 1)
                                                setFlag(!flag)
                                            }} 
                                            src={`${import.meta.env.VITE_APP_IMAGE_SERVER}${item}`} height={70} width={70} className='m-1'/>
                                        })
                                    }
                                </div>
                            </div>

                            <div className='col-12 mb-3'>
                                <button type='submit' className='btn btn-primary w-100'>Update</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
