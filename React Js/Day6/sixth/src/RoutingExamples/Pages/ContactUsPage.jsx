import React from 'react'
import { useSearchParams } from 'react-router-dom'

export default function ContactUsPage() {
    let [searchParams] = useSearchParams()
  return (
    <>

        <h1>This is Contact Us Page</h1>
        {searchParams.get("name")?<h2>Name : {searchParams.get("name")}</h2>:null}
        {searchParams.get("email")?<h2>Email : {searchParams.get("email")}</h2>:null}
        {searchParams.get("phone")?<h2>phone : {searchParams.get("name")}</h2>:null}
        <hr />

    </>
  )
}
