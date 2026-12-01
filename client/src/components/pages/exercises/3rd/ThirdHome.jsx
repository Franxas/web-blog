import { useState, useEffect } from "react";

export default function ThirdHome(props) {

    const [isAboutOn, setIsAboutOn] = useState(false);

    useEffect(() => {

        props.setGameOn(true);
    }, [])

    function About() {

        return (
            <>
                <p>
                    About my third thingy
                </p>
            </>
        )
    }


    return (
        <>
            <div style={{
                display:"flex",
                flexDirection:"column"
            }}>
                <p>Testing Third</p>
                <a 
                    href=""
                    onClick={(e) => {
                        e.preventDefault()
                        setIsAboutOn(!isAboutOn);
                    }}
                >About</a>
                {isAboutOn && About()}
            </div>   
        </>     
    )
}