import React , {useState}from 'react'
const Color = () =>
{
    const [color , setColor ] = useState("#4e97d0")
    const handlecolor = (event) =>
    {
        setColor(event.target.value)
    }
    return(
        <>
            <div className="title">
                <h1 className="title-name" >Color picker</h1>
                <input className ="color-picker" type ='color' value={color} onChange={handlecolor}></input>
                <div className ="ptag">
                        Code of the color: <div className="color-div" style={{backgroundColor:color}}></div>
                        <div className ="inner-div">
                            {color}
                        </div>
                </div>
            </div>
        </>
    );
}

export default Color