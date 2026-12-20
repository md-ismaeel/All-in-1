
// import { useState } from "react";

// export default function Counters() {
//     const [counter, setCounter] = useState<number>(0);

//     const handleIncrease = () => {
//         setCounter((prev) => (prev < 100 ? prev + 1 : prev));
//     };

//     const handleDecrease = () => {
//         setCounter((prev) => (prev > 0 ? prev - 1 : 0));
//     };

//     const handleReset = () => {
//         setCounter(0);
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center p-4">
//             <div className="w-full max-w-sm rounded-2xl border border-slate-700 bg-slate-900 p-8 text-center shadow-2xl">

//                 <h1 className="mb-2 text-2xl font-bold text-white">
//                     Counter App
//                 </h1>

//                 <p className="mb-8 text-sm text-slate-400">
//                     Practice React State Management
//                 </p>

//                 <div className="mb-8 flex h-32 items-center justify-center rounded-xl bg-slate-800">
//                     <span className="text-6xl font-bold text-indigo-400">
//                         {counter}
//                     </span>
//                 </div>

//                 <div className="flex items-center justify-center gap-3">
//                     <button
//                         onClick={handleDecrease}
//                         disabled={counter === 0}
//                         className="rounded-lg bg-red-500 px-5 py-3 font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40"
//                     >
//                         Decrease
//                     </button>

//                     <button
//                         onClick={handleReset}
//                         className="rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white transition hover:bg-slate-600"
//                     >
//                         Reset
//                     </button>

//                     <button
//                         onClick={handleIncrease}
//                         disabled={counter === 100}
//                         className="rounded-lg bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
//                     >
//                         Increase
//                     </button>
//                 </div>

//                 <p className="mt-6 text-sm text-slate-400">
//                     Minimum: 0 | Maximum: 100
//                 </p>

//                 <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">
//                     <div
//                         className="h-full rounded-full bg-indigo-500 transition-all duration-300"
//                         style={{ width: `${counter * 1}%` }}
//                     />
//                 </div>

//             </div>
//         </div>
//     );
// }


import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState<number>(0);

  const increment = (): void => {
    setCount((prev: number) => prev + 1);
  };

  const decrement = (): void => {
    setCount((prev: number) => Math.max(0, prev - 1));
  };

  const reset = (): void => {
    setCount(0);
  };

  return (
    <div className="mx-auto mt-10 max-w-sm rounded-xl border p-6 text-center shadow-lg">
      <h2 className="mb-4 text-2xl font-bold">Counter App</h2>

      <p className="mb-6 text-5xl font-bold">{count}</p>

      <div className="flex justify-center gap-3">
        <button
          onClick={increment}
          className="rounded-lg bg-green-600 px-5 py-2 text-white"
        >
          +
        </button>

        <button
          onClick={decrement}
          className="rounded-lg bg-red-600 px-5 py-2 text-white"
        >
          -
        </button>

        <button
          onClick={reset}
          className="rounded-lg bg-gray-700 px-5 py-2 text-white"
        >
          Reset
        </button>
      </div>
    </div>
  );
}