"use client"

import { useEffect, useState } from "react";
import "./styles.scss";

type Light = "red" | "yellow" | "green";

const durations: Record<Light, number> = {
    red: 4000,
    yellow: 1000,
    green: 3000
}

const nextLightMap: Record<Light, Light> = {
    red: 'yellow',
    yellow: 'green',
    green: 'red'
}

const TrafficLight = () => {
    const [activeLight, setActiveLight] = useState<Light>("red");
    const [isRunning, setIsRunning] = useState<boolean>(false);


    useEffect(() => {
        if (!isRunning) return;

        const timer = setTimeout(() => {
            setActiveLight(prev => nextLightMap[prev]);
        }, durations[activeLight]);

        return () => clearTimeout(timer);
    }, [activeLight, isRunning]);


    return <div className="container">
        <div className="traffic-light">
            <div className={`light red ${activeLight === 'red' ? 'active' : ''}`} />
            <div className={`light yellow ${activeLight === 'yellow' ? 'active' : ''}`} />
            <div className={`light green ${activeLight === 'green' ? 'active' : ''}`} />
        </div>
        <div className="buttons">
            <button type="button" onClick={() => setIsRunning(true)}>Start</button>
            <button type="button" onClick={() => setIsRunning(false)}>Pause</button>
        </div>
    </div>
}

export default TrafficLight;