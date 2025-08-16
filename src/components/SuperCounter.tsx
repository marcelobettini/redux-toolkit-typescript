import { useState } from "react"
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
    incremented,
    incrementByStep,
    decremented,
    reset,
    incrementAsync,
} from "../features/counter/counterSlice"

const SuperCounter = () => {
    const count = useAppSelector((state) => state.counter.value)
    const dispatch = useAppDispatch()
    const [incrementStep, setIncrementStep] = useState(2)
    return (
        <>
            <p className="count">{count}</p>
            <button
                onClick={() => dispatch(incremented())}
                aria-label="Increment value"
            >
                Increment
            </button>
            <button
                onClick={() => dispatch(decremented())}
                aria-label="Decrement value"
            >
                Decrement
            </button>
            <button onClick={() => dispatch(reset())}>Reset</button>
            <input
                aria-label="Increment step value"
                value={incrementStep}
                onChange={(e) => setIncrementStep(+e.target.value)}
            />
            <button
                onClick={() => dispatch(incrementByStep(incrementStep || 0))}
                aria-label="Increment by step"
            >
                Add by Step
            </button>
            <button
                onClick={() => dispatch(incrementAsync(incrementStep || 0))}
                aria-label="Async increment by step"
                className="asyncButton"
            >
                Async Add by Step
            </button>
        </>
    )
}

export default SuperCounter
