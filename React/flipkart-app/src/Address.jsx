import React from "react";
const fullAddress={
    "id":1,
    "name":"Ayaz",
    "lname":"tarkesa",
    "mobile":"6355462072",
    "address":"tower roead bhatiya sheri amreli"
}

// create A function 

function AddressApp()
{
    return (
        <>
        <div className="app">


            <h1>Employe id is : {fullAddress.id}</h1>
            <h1>Employe name is : {fullAddress.name}</h1>
            <h1>Employe lname is : {fullAddress.lname}</h1>
            <h1>Employe mobile is : {fullAddress.mobile}</h1>
            <h1>Employe address is : {fullAddress.address}</h1>

        </div>
        
        
        </>
    )
}

export default AddressApp
