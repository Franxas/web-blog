import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function ThirdPlayer(props) {

    const elemRef = useRef(null);
    const elements = useRef([]);
    const currPage = useLocation();

    function getElements() {
        
        const elms = [...document.querySelectorAll("a, p")];
        console.log(elms);
        elements.current = elms;
    }

    useEffect(() => {
        getElements();
    }, [currPage.pathname])

    useEffect(() => {

        
        const parentElem = elemRef.current;
        const element = createSketch();

        //return () => element.remove();
    }, [props.gameOn]);

    function createSketch() {

        const sketch = (p) => {

            let x = 0;
            let y = 0;
            const speed = 2;
            const radius = 15;

            p.setup = () => {
            
                p.createCanvas(
                    window.innerWidth,
                    window.innerHeight,
                );

                p.canvas.style.position = "absolute";
                p.canvas.style.top = "0";
                p.canvas.style.left = "0";
                p.canvas.style.zIndex = "9999";
                p.canvas.style.pointerEvents = "none";
                
            };

            p.draw = () => {

                p.clear();
                
                // WASD movement
                if (p.keyIsDown(87)) y -= speed; // W
                if (p.keyIsDown(83)) y += speed; // S
                if (p.keyIsDown(65)) x -= speed; // A
                if (p.keyIsDown(68)) x += speed; // D

                // Keep player inside window
                x = p.constrain(
                    x,
                    0 + radius,
                    p.width - radius
                );

                y = p.constrain(
                    y,
                    0 + radius,
                    p.height - radius
                );

                // Draw player
                p.noStroke();
                p.fill(255, 60, 60);
                p.circle(x, y, radius * 2);
            };

            p.windowResized = () => {
                p.resizeCanvas(
                    window.innerWidth,
                    window.innerHeight
                );
            };

            p.keyPressed = () => {
                if (p.key === "z") {


                    console.log("pressed z");
                    //console.log(elements);
                    elements.current[1]?.click();

                }
            }

        };

        return new p5(sketch);
    }

    return <div ref={elemRef} />;
}