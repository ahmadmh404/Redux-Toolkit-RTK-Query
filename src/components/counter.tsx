import { useAppDispatch, useAppSelector } from "../hooks/store";
import {
  increment,
  decrement,
  incrementByAmount,
} from "./../features/counter/counter-slice";

export function Counter() {
  const counter = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="space-y-5">
      <h2 className="text-4xl">Counter: {counter}</h2>

      <div className="flex gap-4">
        <button
          className="border px-4 py-1.5"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>
        <button
          className="border px-4 py-1.5"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>

        <button
          className="border px-4 py-1.5"
          onClick={() => dispatch(incrementByAmount(5))}
        >
          Increment By 5
        </button>
      </div>
    </div>
  );
}
