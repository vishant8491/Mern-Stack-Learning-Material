import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import HomePage from './Pages/HomePage'
import AboutPage from './Pages/AboutPage'
import ShopPage from './Pages/ShopPage'
import FeaturesPage from './Pages/FeaturesPage'
import TestimonialPage from './Pages/TestimonialPage'
import FaqPage from './Pages/FaqPage'
import ContactUsPage from './Pages/ContactUsPage'
import AdminHomePage from './Pages/Admin/AdminHomePage'

import AdminMaincategoryPage from './Pages/Admin/Maincategory/AdminMaincategoryPage'
import AdminMaincategoryCreatePage from './Pages/Admin/Maincategory/AdminMaincategoryCreatePage'
import AdminMaincategoryUpdatePage from './Pages/Admin/Maincategory/AdminMaincategoryUpdatePage.jsx'

import AdminSubcategoryPage from './Pages/Admin/Subcategory/AdminSubcategoryPage'
import AdminSubcategoryCreatePage from './Pages/Admin/Subcategory/AdminSubcategoryCreatePage'
import AdminSubcategoryUpdatePage from './Pages/Admin/Subcategory/AdminSubcategoryUpdatePage.jsx'

import AdminBrandPage from './Pages/Admin/Brand/AdminBrandPage'
import AdminBrandCreatePage from './Pages/Admin/Brand/AdminBrandCreatePage'
import AdminBrandUpdatePage from './Pages/Admin/Brand/AdminBrandUpdatePage.jsx'

import AdminFeaturePage from './Pages/Admin/Feature/AdminFeaturePage'
import AdminFeatureCreatePage from './Pages/Admin/Feature/AdminFeatureCreatePage'
import AdminFeatureUpdatePage from './Pages/Admin/Feature/AdminFeatureUpdatePage.jsx'

import AdminFaqPage from './Pages/Admin/Faq/AdminFaqPage'
import AdminFaqCreatePage from './Pages/Admin/Faq/AdminFaqCreatePage'
import AdminFaqUpdatePage from './Pages/Admin/Faq/AdminFaqUpdatePage.jsx'

import AdminSettingPage from './Pages/Admin/Setting/AdminSettingPage'

import AdminProductPage from './Pages/Admin/Product/AdminProductPage'
import AdminProductCreatePage from './Pages/Admin/Product/AdminProductCreatePage'
import AdminProductUpdatePage from './Pages/Admin/Product/AdminProductUpdatePage.jsx'
import PrivacyPolicyPage from './Pages/Policies/TermsConditionsPage.jsx'
import RefundPolicyPage from './Pages/Policies/TermsConditionsPage.jsx'
import TermsConditionsPage from './Pages/Policies/TermsConditionsPage.jsx'
import ProductPage from './Pages/ProductPage.jsx'
import ErrorPage from './Pages/ErrorPage.jsx'
import SignupPage from './Pages/User/SignupPage.jsx'
import LoginPage from './Pages/User/LoginPage.jsx'
import ProfilePage from './Pages/User/ProfilePage.jsx'
import CartPage from './Pages/User/CartPage.jsx'
import CheckoutPage from './Pages/User/CheckoutPage.jsx'
import OrderConfirmation from './Pages/User/OrderConfirmation.jsx'
import AdminNewsletterPage from './Pages/Admin/Newsletter/AdminNewsletterPage.jsx'
import AdminContactUsPage from './Pages/Admin/ContactUs/AdminContactUsPage.jsx'
import AdminContactUsShowPage from './Pages/Admin/ContactUs/AdminContactUsShowPage.jsx'
import AdminCheckoutPage from './Pages/Admin/Checkout/AdminCheckoutPage.jsx'
import AdminCheckoutShowPage from './Pages/Admin/Checkout/AdminCheckoutShowPage.jsx'
import AdminUserPage from './Pages/Admin/User/AdminUserPage.jsx'
import AdminUserCreatePage from './Pages/Admin/User/AdminUserCreatePage.jsx'
import AdminUserUpdatePage from './Pages/Admin/User/AdminUserUpdatePage.jsx'


export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path='' element={<HomePage/>}/>
          <Route path='/about'      element={<AboutPage/>}/>
          <Route path='/shop'       element={<ShopPage/>} />
          <Route path='/features'   element={<FeaturesPage/>} />
          <Route path='/testimonial'element={<TestimonialPage/>} />
          <Route path='/faq'        element={<FaqPage/>} />
          <Route path='/contactus'  element={<ContactUsPage/>} />
          <Route path='/product/:id'  element={<ProductPage/>} />

          <Route path='/privacy-policy'  element={<PrivacyPolicyPage/>} />
          <Route path='/refund-policy'  element={<RefundPolicyPage/>} />
          <Route path='/T&C'  element={<TermsConditionsPage/>} />

          <Route path='/signup'  element={<SignupPage/>} />
          <Route path='/login'  element={<LoginPage/>} />

          {
            localStorage.getItem("login")?
            <>
          <Route path='/profile'  element={<ProfilePage/>} />
          <Route path='/cart'  element={<CartPage/>} />
          <Route path='/checkout'  element={<CheckoutPage/>} />
          <Route path='/order-confirmation'  element={<OrderConfirmation/>} />
            </>:null
          }

          {
            localStorage.getItem("login") && localStorage.getItem("role")!=="Buyer"?
            <>
              <Route path='/admin' element={<AdminHomePage/>}/>

          <Route path='/admin/maincategory' element={<AdminMaincategoryPage/>}/>
          <Route path='/admin/maincategory/create' element={<AdminMaincategoryCreatePage/>}/>
          <Route path='/admin/maincategory/update/:id' element={<AdminMaincategoryUpdatePage/>}/>

          <Route path='/admin/subcategory' element={<AdminSubcategoryPage/>}/>
          <Route path='/admin/subcategory/create' element={<AdminSubcategoryCreatePage/>}/>
          <Route path='/admin/subcategory/update/:id' element={<AdminSubcategoryUpdatePage/>}/>

          <Route path='/admin/brand' element={<AdminBrandPage/>}/>
          <Route path='/admin/brand/create' element={<AdminBrandCreatePage/>}/>
          <Route path='/admin/brand/update/:id' element={<AdminBrandUpdatePage/>}/>

          <Route path='/admin/feature' element={<AdminFeaturePage/>}/>
          <Route path='/admin/feature/create' element={<AdminFeatureCreatePage/>}/>
          <Route path='/admin/feature/update/:id' element={<AdminFeatureUpdatePage/>}/>

          <Route path='/admin/faq' element={<AdminFaqPage/>}/>
          <Route path='/admin/faq/create' element={<AdminFaqCreatePage/>}/>
          <Route path='/admin/faq/update/:id' element={<AdminFaqUpdatePage/>}/>

          <Route path='/admin/product' element={<AdminProductPage/>}/>
          <Route path='/admin/product/create' element={<AdminProductCreatePage/>}/>
          <Route path='/admin/product/update/:id' element={<AdminProductUpdatePage/>}/>

          <Route path='/admin/setting' element={<AdminSettingPage/>}/>
          <Route path='/admin/newsletter' element={<AdminNewsletterPage/>}/>

          <Route path='/admin/contactus' element={<AdminContactUsPage/>}/>
          <Route path='/admin/contactus/show/:id' element={<AdminContactUsShowPage/>}/>

          <Route path='/admin/checkout' element={<AdminCheckoutPage/>}/>
          <Route path='/admin/checkout/show/:id' element={<AdminCheckoutShowPage/>}/>

          {
            localStorage.getItem("role") === "Super Admin"?
            <>
            <Route path='/admin/user' element={<AdminUserPage/>}/>
            <Route path='/admin/user/create' element={<AdminUserCreatePage/>}/>
            <Route path='/admin/user/update/:id' element={<AdminUserUpdatePage/>}/>
            </>: null
          }
            </>:null
          }

          <Route path='/*' element={<ErrorPage/>}/>

        </Routes>
      <Footer/>
    </BrowserRouter>
  )
}
