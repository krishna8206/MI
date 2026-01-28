import { useState, useEffect } from 'react';

const LIGHT_DURATIONS = {
    green: 3000,
    yellow: 500,
    red: 4000,
};

const NEXT_LIGHT = {
    green: 'yellow',
    yellow: 'red',
    red: 'green',
};

export function useTrafficLight() {
    const [currentLight, setCurrentLight] = useState('green');
    const [secondsLeft, setSecondsLeft] = useState(LIGHT_DURATIONS.green / 1000);

    useEffect(() => {
        // Reset timer when light changes
        setSecondsLeft(LIGHT_DURATIONS[currentLight] / 1000);

        const timerInterval = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) {
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        const switchTimeout = setTimeout(() => {
            setCurrentLight((prev) => NEXT_LIGHT[prev]);
        }, LIGHT_DURATIONS[currentLight]);

        return () => {
            clearInterval(timerInterval);
            clearTimeout(switchTimeout);
        };
    }, [currentLight]);

    // Handle the edge case where secondsLeft needs to be exact sync? 
    // With the above logic:
    // Green starts. seconds=3. 
    // t=0: render 3.
    // t=1000: render 2.
    // t=2000: render 1.
    // t=3000: switch to Yellow. seconds=0.5 (rounded to 1? or 0?)

    // Requirement says "Countdown timer (in seconds)".
    // Yellow is 500ms. Displaying seconds might be just 1 or 0.
    // We can ceil it.

    // red --> 4sec
    // yellow --> 1sec
    // green --> 3sec (conti..... looping ......)


    return {
        currentLight,
        secondsLeft: Math.ceil(secondsLeft),
        config: LIGHT_DURATIONS
    };
}
