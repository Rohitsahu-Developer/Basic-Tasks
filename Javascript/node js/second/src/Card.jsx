import React from "react";

export default function Card(props) {
  return (
    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100">
        <div className="card position-relative">
          <p style={
            {
                background:'rgba(0,0,0,0.4)',
                // width:"100%",
                // height: "100%",
                color: "white"
            }
          } className='position-absolute top-0 left-0'>

          </p>
        </div>
        <img
          src={props.path}
          className="card-img-top"
          alt="product"
        />

        <div className="card-body">
          <h5 className="card-title">{props.name}</h5>
         
          <p className="text-muted mb-0">Category: Men's Clothing</p>
        </div>
      </div>
    </div>
  );
}
