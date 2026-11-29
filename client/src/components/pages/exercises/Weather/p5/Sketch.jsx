import { useEffect, useRef } from "react";
import { Cloud } from "./Cloud.js";
import { Rain } from "./Rain.js";
import { Particle } from "./Particle.js";
import { Snow } from "./Snow.js";

export function Sketch(props) {
    const elemRef = useRef(null);

    const weatherData = props.weatherData;

    useEffect(() => {

        if (weatherData) {
            const parentElem = elemRef.current;
            const element = createSketch(parentElem);

            return () => {
                element.remove();
            } 
        }
    }, [weatherData]);

    function createSketch(parent) {

        const sketch = (p) => {

            let clouds = [];
            let parts = [];
            let raindrops = [];
            let snowFlakes = [];
            let engine;
            let world;
            let wind;
            let skyColor = [0, 0, 0];
        
            p.setup = () => {
                const canvas = p.createCanvas(300, 300);
                canvas.parent(parent);
                p.frameRate(50);

                let isDayTime = (
                    weatherData.currtime > weatherData.sunrise &&
                    weatherData.currtime < weatherData.sunset   
                );

                if (isDayTime) {
                    skyColor[0] = 190;
                    skyColor[1] = 190;
                    skyColor[2] = 255;
                } else {
                    skyColor[0] = 30;
                    skyColor[1] = 30;
                    skyColor[2] = 90;
                }

                wind = getWindVector(weatherData.wind);

                engine = Matter.Engine.create();
                world = engine.world;
                world.gravity.y = 0;

                // wind particles
                for(let i = 0; i < 50; i++) {
                    parts.push(new Particle(p, world, wind));
                }

                // rain
                let rainAmt;
                if (!weatherData.rain) {
                    rainAmt = 0;
                } else {
                    rainAmt = Math.ceil(p.map(weatherData.rain, 0, 25, 3, 200, true));
                }
                for (let i = 0;  i < rainAmt; i++) {
                    raindrops.push(new Rain(p, world, wind));
                }

                // clouds
                let cloudsAmt;
                cloudsAmt = Math.ceil(p.map(weatherData.clouds, 0, 100, 1, 30, true));
                console.log("clouds");
                console.log(cloudsAmt);
                for (let i = 0; i < cloudsAmt; i++) {
                    clouds.push(new Cloud(p, world, wind, weatherData.rain, weatherData.snow));
                }

                let snowAmt;
                if (!weatherData.snow) {
                    snowAmt = 0;
                } else {
                    snowAmt = Math.ceil(p.map(weatherData.snow, 0, 2.5, 2, 50, true));
                }
                // snow
                for (let i = 0;  i < snowAmt; i++) {
                    snowFlakes.push(new Snow(p, world, wind));
                }
            }

            p.draw = () => {
                 p.background(skyColor[0], skyColor[1], skyColor[2]);

                Matter.Engine.update(engine);

                clouds.map(c => {
                    c.update();
                })
                parts.map(part => {
                    part.update();
                })

                raindrops.map(r => {
                    r.update();
                })
                
                snowFlakes.map(s => {
                    s.update();
                })
                
            }

            function getWindVector(wind) {
                const { speed, deg } = wind;

                // Convert degrees to radians
                const radians = deg * (Math.PI / 180);

                // Convert meteorological direction (wind coming FROM)
                // into the direction the wind is actually blowing TO
                const direction = radians + Math.PI;

                // Scale wind speed to your simulation
                const strength = speed * 0.0000014;

                const res = {
                    x: Math.sin(direction) * strength,
                    y: -Math.cos(direction) * strength
                };

                console.log("testing wind");
                console.log(res);

                return res;
            }
        }
        return new p5(sketch);
    }

    return <div ref={elemRef}></div>
}