import React, { useEffect, useState } from 'react'

import { getMaincategory } from '../Redux/ActionCreator/MaincategoryActionCreators'
import { getSubcategory } from '../Redux/ActionCreator/SubcategoryActionCreators'
import { getBrand } from '../Redux/ActionCreator/BrandActionCreators'
import { getProduct } from '../Redux/ActionCreator/ProductActionCreators'
import { useDispatch, useSelector } from 'react-redux'
import SingleProduct from '../Components/SingleProduct'

let colors = ["White","Black", "Blue", "Red", "Green", "Yellow", "Pink", "Navy","Gray","Orange","Lavender","N/A"]
let sizes = ["XXXL", "XXL", "XL", "L", "M", "SM", "XS", "NB", "26", "28", "30", "32", "34", "36", "38", "40", "42", "N/A"]

export default function ShopPage() {
  let [search, setSearch] = useState("")
  let [shortFilter, setSortFilter] = useState(1)
  let [filter, setFilter] = useState({
    maincategory: [],
    subcategory: [],
    brand: [],
    color:[],
    size: []
})

  let [data,setData] = useState([])
  let MaincategoryStateData = useSelector(state => state.MaincategoryStateData)
  let SubcategoryStateData = useSelector(state => state.SubcategoryStateData)
  let BrandStateData = useSelector(state => state.BrandStateData)
  let ProductStateData = useSelector(state => state.ProductStateData)

  let dispatch = useDispatch()

  function getInputCheckbox(key, value){
    let arr = filter[key]

    if(arr.includes(value))
      arr = arr.filter(x => x!==value)
    else
      arr.push(value)
    setFilter({ ...filter, [key]:arr })
    applyFilter({ ...filter, [key]: arr})
  }


  function applyFilter(filter) {
    let data = ProductStateData.filter(x => x.status &&
      (filter.maincategory.length === 0 || filter.maincategory.includes(x.maincategory))  &&
      (filter.subcategory.length === 0 || filter.subcategory.includes(x.subcategory))  &&
      (filter.brand.length === 0 || filter.brand.includes(x.brand)) ||
      (filter.color.length === 0 || (new Set(filter.color).intersection(new Set(x.color))).size>0)
    )
      applySortFilter(shortFilter, data)
    
  }

  function postSearchData(e){
    e.preventDefault()
    let ch = search.toLocaleLowerCase()
    let data = ProductStateData.filter(x=>x.status &&
      (x.name.toLocaleLowerCase().includes(ch))||
      (x.maincategory.toLocaleLowerCase().includes(ch) === ch)||
      (x.subcategory.toLocaleLowerCase().includes(ch) === ch)||
      (x.brand.toLocaleLowerCase() === ch)||
      (x.color.find(x=>x.toLocaleLowerCase() === ch))
    )                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
    applySortFilter(shortFilter, data)
  }

  function applySortFilter(shortFilter, data) {
    setSortFilter(shortFilter)
    if(shortFilter === "1")
      data = data.sort((x, y) => y.id.localeCompare(x.id))
    else if(shortFilter === "2")
      data = data.sort((x, y) => x.finalPrice-y.finalPrice)
    else
      data = data.sort((x, y) => y.finalPrice-x.finalPrice)

    setData(data)
  }
  

  useEffect(() => {
    (() => dispatch(getMaincategory()))()
  },[MaincategoryStateData])

  
  useEffect(() => {
    (() => dispatch(getSubcategory()))()
  },[SubcategoryStateData])

  
  useEffect(() => {
    (() => dispatch(getBrand()))()
  },[BrandStateData])

  
  useEffect(() => {
    (() => { dispatch(getProduct())
    if (ProductStateData.length > 0)
      applyFilter(filter)
  })()
  },[ProductStateData])



  return (
    <>
        <div className="container-fluid my-3">
          <div className="row">
            <div className="col-lg-2">
              <h5 className='bg-primary p-1 text-light text-center rounded'>Maincategory</h5>
              {
                MaincategoryStateData.filter(x=>x.status).map(item=>{
                  return <div key={item.id} className='ms-2 text-dark'>
                    <input type="checkbox" onChange={()=> getInputCheckbox('maincategory', item.name)} checked={filter.maincategory.includes(item.name)}  name={item.name}/>
                    <label className='ms-2'>{item.name}</label>
                  </div>
                })
              }
              <h5 className='bg-primary p-1 text-light text-center rounded mt-3'>Subcategory</h5>
              {
                SubcategoryStateData.filter(x=>x.status).map(item=>{
                  return <div key={item.id} className='ms-2 text-dark'>
                    <input type="checkbox" onChange={()=> getInputCheckbox('subcategory', item.name)} checked={filter.subcategory.includes(item.name)}  name={item.name}/>
                    <label className='ms-2'>{item.name}</label>
                  </div>
                })
              }
              <h5 className='bg-primary p-1 text-light text-center rounded mt-3'>Brand</h5>
              {
                BrandStateData.filter(x=>x.status).map(item=>{
                  return <div key={item.id} className='ms-2 text-dark'>
                    <input type="checkbox" onChange={()=> getInputCheckbox('brand', item.name)} checked={filter.brand.includes(item.name)}  name={item.name}/>
                    <label className='ms-2'>{item.name}</label>
                  </div>
                })
              }
              <h5 className='bg-primary p-1 text-light text-center rounded mt-3'>Color</h5>
              {
                colors.map((item, index)=>{
                  return <div key={index} className='ms-2 text-dark'>
                    <input type="checkbox" onChange={()=> getInputCheckbox('color', item)} checked={filter.color.includes(item)}  name={item}/>
                    <label className='ms-2'>{item}</label>
                  </div>
                })
              }
              <h5 className='bg-primary p-1 text-light text-center rounded mt-3'>Brand</h5>
              {
                sizes.map(item=>{
                  return <div key={item} className='ms-2 text-dark'>
                    <input type="checkbox" onChange={()=> getInputCheckbox('size', item)} checked={filter.size.includes(item)}  name={item}/>
                    <label className='ms-2'>{item}</label>
                  </div>
                })
              }
            </div>
            <div className="col-lg-10">
            <div className="row">
              <div className="col-lg-8">
                <form onSubmit={postSearchData} className='btn-group w-100'>
                  <input type="search" name='search' onChange={(e)=>setSearch(e.target.value)} placeholder='Search Product By
                  Name , Maincategory, Subcategory, Brand, Color etc' className='form-control border-primary rounded-start rounded-0'/>
                  <button className='btn btn-primary'>Search</button>
                </form>
              </div>
              <div className="col-lg-4">
                <select name='sortFilter' onChange={(e)=>applySortFilter(e.target.value, data)} className='form-control border-primary'>
                  <option value="1">Latest</option>
                  <option value="2">Price : Low to High</option>
                  <option value="3">Price : High to Low</option>
                </select>
              </div>
            </div>
              <div className="row mt-3">
                {
                  data.map((item)=>{
                    return <div className='col-lg-4 col-md-6 col-12 mb-3' key={item.id}>
                      <SingleProduct item={item}/>
                    </div>
                  })
                }
              </div>
            </div>
          </div>
        </div>
    </>
  )
}
