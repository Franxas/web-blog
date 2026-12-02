import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import { Player } from "./Player.js";
import { HTMLElement } from "./HTMLElement.js";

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

            let player;
            let htmlElement;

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

                player = new Player(p);
                htmlElement = new HTMLElement(p, elements.current[6]);
                
            };

            p.draw = () => {

                p.clear();
                // Draw player
                player.update();

                if (htmlElement) {
                    htmlElement.display();
                }

                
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
                    elements.current[2]?.click();

                }

                if (p.key === "x") {

                    console.log(elements);
                    console.log("elm pos:")
                    console.log(elements.current[6]?.getBoundingClientRect());
                    htmlElement = new HTMLElement(p, elements.current[2]);

                }

                
            }

        };

        return new p5(sketch);
    }

    return <div ref={elemRef} />;
}