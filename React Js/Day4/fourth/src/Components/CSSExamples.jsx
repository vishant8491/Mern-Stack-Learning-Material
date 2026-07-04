import React from 'react'

const myStyle = {
    heading: {
        backgroundColor: "green",
        color: "white",
        padding: 10,
        textAlign: "center"
    },
    para: {
        backgroundColor: "orangered",
        color: "white",
        padding: 20,
        textAlign: "justify"
    },
    blue: { backgroundColor: "blue"},
    violet: { backgroundColor: "violet"},
    red: {backgroundColor: "red"},
    purple: {backgroundColor: "purple"}
}
export default function CSSExamples() {
  return (
    <>
        <div className="main">
            <div className="center">
                <h1 style={{
                    backgroundColor: "navy",
                    color: "white",
                    padding: 10,
                    textAlign: "center"
                }}
                >Lorem ipsum dolor sit amet consectetur, adipisicing elit. Error, suscipit.</h1>
                <h1 style={{ ...myStyle.heading, ...myStyle.blue}}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam fugit vero eveniet perferendis cupiditate eius similique quas labore rerum repudiandae iusto non, neque quis ipsum tempore ad nulla natus. Labore quisquam earum consectetur? Earum ad impedit voluptas ea mollitia. Pariatur laudantium corrupti minus nemo nostrum iusto fugiat assumenda id quod.</h1>
                <h1 style={{ ...myStyle.heading, ...myStyle.violet}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sequi nihil incidunt veritatis impedit facilis quia distinctio a placeat itaque ab inventore, dolorem est aperiam laboriosam id sit quam eaque debitis?</h1>
                <h1 style={{ ...myStyle.heading, ...myStyle.red}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita modi sed magnam possimus natus velit sint obcaecati maiores distinctio, eum soluta iusto deleniti exercitationem rem, asperiores ut amet perspiciatis explicabo consequuntur laborum! Vero placeat laudantium ea sint. Unde laboriosam consequatur modi. Enim nisi maiores quaerat excepturi ducimus molestias quas optio facere veniam earum consectetur perspiciatis aliquam itaque, blanditiis obcaecati illum!</h1>
                <h1 style={{ ...myStyle.heading, ...myStyle.purple}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cumque nam quae, odio ea quam quasi a rem perferendis totam dolore tenetur porro molestias nesciunt consectetur quo at. Consectetur dignissimos corrupti provident rem minima cumque non vitae. Tempore illo placeat voluptas perferendis quas dicta dolorem dolor exercitationem at inventore? Quo, incidunt.</h1>
            </div>
        </div>
    </>
  )
}
