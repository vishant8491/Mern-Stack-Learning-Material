import React from "react";

export default function BootstrapExamples() {
  let data = [
    {id:1,name:"Product1",basePrice:2500,discount:50,finalPrice:1250,pic:"/images/p1.avif"},
    {id:2,name:"Product2",basePrice:2300,discount:50,finalPrice:1250,pic:"/images/p2.avif"},
    {id:3,name:"Product3",basePrice:2500,discount:50,finalPrice:1250,pic:"/images/p3.avif"},
    {id:4,name:"Product4",basePrice:2500,discount:50,finalPrice:1250,pic:"/images/p4.avif"},
    {id:5,name:"Product5",basePrice:2200,discount:50,finalPrice:1250,pic:"/images/p5.avif"},
    {id:6,name:"Product6",basePrice:2100,discount:50,finalPrice:1250,pic:"/images/p6.avif"},
    {id:7,name:"Product7",basePrice:2700,discount:50,finalPrice:1250,pic:"/images/p7.avif"},
    {id:8,name:"Product8",basePrice:2900,discount:50,finalPrice:1250,pic:"/images/p8.avif"},
    {id:9,name:"Product9",basePrice:2500,discount:50,finalPrice:1250,pic:"/images/p9.avif"},
    {id:10,name:"Product10",basePrice:2400,discount:50,finalPrice:1250,pic:"/images/p10.avif"},
    {id:11,name:"Product11",basePrice:2500,discount:50,finalPrice:1250,pic:"/images/p11.avif"},
    {id:12,name:"Product12",basePrice:2500,discount:50,finalPrice:1250,pic:"/images/p12.avif"}
  ]
  return (
    <>
      {/* <h1 classNameName='bg-primary text-light p-3 m-3 text-center rounded-pill'>Hello World</h1> */}
      <nav className="navbar navbar-expand-lg bg-primary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Navbar
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Link
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      Action
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Another action
                    </a>
                  </li>
                  <li>
                    <hr classNameName="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Something else here
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true">
                  Disabled
                </a>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

  <div id="carouselExampleIndicators" className="carousel slide">
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="/images/image2.jpg" height={675} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="/images/image3.jpg" height={675} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="/images/image5.jpg" height={675} className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
<div className="container-fluid">
    <h4 className="bg-primary text-center text-light p-2">Latest Products</h4>
    <div className="row">
      {data.map(item=>{
        return <div key={item.id} className="col-xxl-1 col-xl-2 col-lg-3 col-sm-4 col-md-6 col-12">
        <div className="card">
        <img src={item.pic}  height={250} className="card-img-top" alt="..."/>
        <div className="card-body">
        <h5 className="card-title">{item.name}</h5>
        <p className="card-text"><del>&#8377;{item.basePrice}</del> &#8377;{item.finalPrice} <sup>{item.discount}% Off</sup></p>
        <a href="#" className="btn btn-primary w-full">Add to Cart</a>
  </div>
</div>
        </div>
      })}
    </div>
    <div className="row">
      <div className="col-lg-6">
        <img src="/images/p13.avif" className="img-fluid" alt="" />
      </div>
      <div className="col-lg-6">
        <h5 className="text-center p-2 bg-dark text-white">Do You Have Any Query</h5>
        <div className="row">
          <div className="col-12 mb-3">
            <label>Name*</label>
            <input type="text" name="name" placeholder="Full Name" className="form-control border-dark"/>
          </div>
          <div className="col-md-6 mb-3">
            <label>Email*</label>
            <input type="email" name="email" placeholder="Email Address" className="form-control border-dark"/>
          </div>
          <div className="col-md-6 mb-3">
            <label>Phone*</label>
            <input type="tel" name="phone" pattern="[6-9]{1}[0-9]{9}" placeholder="Phone Number" className="form-control border-dark"/>
          </div>
          <div className="col-12 mb-3">
            <label>Subject*</label>
            <input type="text" name="text" placeholder="Subject" className="form-control border-dark"/>
          </div>
          <div className="col-12 mb-3">
            <label>Message*</label>
            <textarea name="message" placeholder="Message..." rows={4} className="form-control border-dark"></textarea>
          </div>
          <div className="col-12 mb-3">
              <button type="submit" className="btn btn-dark w-100 ">Submit</button>
          </div>
        </div>
      </div>
    </div>
</div>
    </>
  );
}

/**
CSS Property                          Bootstrap className
text-align:left                       text-start
text-align:right                      tect-end
text-align:justify                    text-justify
text-align:center                     text-center
 
display:block                         d-block
display:inline                        d-inline
display:none                          d-none
display:inline-block                  d-inline-block

display:flex                          f-flex
display-direction:row                 flex-row
display-direction:row-reverse         flex-row-reverse
flex-direction:column                 flex-column
flex-direction:column-reverse         flex-column-reverse

justify-content:space-around          justify-content-around
justify-content:space-between         justify-content-between
justify-content:space-evenly          justify-content-evenly
justify-content:flex-start            justify-content-start
justify-content:flex-end              justify-content-end
justify-content:center                justify-content-center

position:static                       position-static
position:relative                     position-relative
position:absolute                     position-absolute
position:sticky                       position-sticky
position:fixed                        position-fixed
top:100px                             top-0 top-50 top-100
bottom:100px                          bottom-0 top-50 top-100
left:100px                            left-0 top-50 top-100
right:100px                           right-0 top-50 top-100

padding:10px                          p-1 p-2 p-3 p-4 p-5
padding-top:10px                      pt-1 pt-2 pt-3 pt-4 pt-5
padding-bottom:10px                   pb-1 pb-2 pb-3 pb-4 pb-5
padding-left:10px                     ps-1 ps-2 ps-3 ps-4 ps-5
padding-right:10px 0                  pe-1 pe-2 pe-3 pe-4 pe-5
padding:10px 0                        py-1 py-2 py-3 py-4 py-5
padding:0 10px                        px-1 px-2 px-3 px-4 px-5

margin:10px                           m-1 m-2 m-3 m-4 m-5
margin-top:10px                       mt-1 mt-2 mt-3 mt-4 mt-5
margin-bottom:10px                    mb-1 mb-2 mb-3 mb-4 mb-5
margin-left:10px                      ms-1 ms-2 ms-3 ms-4 ms-5
margin-right:10px                     me-1 me-2 me-3 me-4 me-5
margin:10px 0                         my-1 my-2 my-3 my-4 my-5
margin:0 10px                         mx-1 mx-2 mx-3 mx-4 mx-5
margin:auto                           m-auto

width:100%                            w-100 w-75 w-50 w-25
height:100%                           h-100 h-75 h-50 h-25
font-size:10px                        fs-1 fs-2 fs-3 fs-4 fs-5

                                      btn btn-dark btn-secondary bt-info
                                      btn-success btn-danger btn-warning
                                      btn-light btn-dark btn-link

background-color:red                  bg-dark bg-secondary bg-info bg-success
                                      bg-dark bg-light bg-warning bg-danger

color:red                             text-dark text-secondary text-info
                                      text-dark text-light text-warning
                                      text-danger

                       
                                      form-control form-select form-label
                                      form-check-input

                                      border border-1 border-2 border-3 border-4
                                      border-5 border-dark border-secondary
                                      border-info border-dark border-light
                                      border-warning border-danger

border-radius:50%                     rounded rounded-top rounded-end
                                      rounded-bottom rounded-start rounded-circle
                                      rounded-pill

float-left                            float-start
float-right                           float-end
                                      etc


Breakpoint                  Class infix Dimensions
X-Small                     None        <576px
Small                       sm          >= 576px
Medium                      md          >= 768px
Large                       lg          >= 992px
Extra large                 xl          >= 1200px
Extra extra large           xxl         >= 1400px


<div className="row">
  <div className="col-xxl-1 col-xl-2 col-lg-3 col-md-4 col-sm-6 col-12">
    -------
    Element
    -------
  </div>
</div>

col-xxl   i.e 12 items in a row
col-xl-2  i.e 6 items in a row
col-lg-3  i.e 4 items in a row
col-md-4  i.e 3 items in a row
col-sm-6  i.e 2 items in a row
col-12    i.e 1 items in a row


<div className="row">
  <div className="col-lg-3 col-sm-6"
    -------
    Element
    -------
  </div>
</div>


col-lg-3  i.e in xxl xl and lg screen, 4 items in a row
col-sm-6  i.e in a md and sm screen, 2 items in a row
          and default for X-small, 1-item in a row
 */
