import React, { useState } from 'react'
import "./App.css"
import { FaLongArrowAltRight, FaLongArrowAltLeft } from "react-icons/fa";

function App() {

    const [leftItem, setLeftItem] = useState([
        { id: 1, value: "Qustion 1", checked: false },
        { id: 2, value: "Qustion 2", checked: false },
        { id: 3, value: "Qustion 3", checked: false },
        { id: 4, value: "Qustion 4", checked: false }
    ])

    const [rightItem, setRightItem] = useState([])

    function handleCheck(id, side) {
        if (side === "left") {
            setLeftItem(prev =>
                prev.map(item =>
                    item.id === id
                        ? { ...item, checked: !item.checked }
                        : item
                )
            );
        }
        else {
            setRightItem(prev => prev.map(item =>
                item.id === id ? { ...item, checked: !item.checked } : item
            ))
        }
    }

    function moveToRight() {
        const slectedItem = leftItem.filter((item) => item.checked)
        setRightItem((prev) => [...prev, ...slectedItem.map((item) => ({ ...item, checked: false }))])

        setLeftItem((prev) => prev.filter((item) => !item.checked))
    }

    function moveToLeft() {
        const slectedItem = rightItem.filter((item) => item.checked)
        setLeftItem((prev) => [...prev, ...slectedItem.map((item) => ({
            ...item, checked: false
        }))])

        setRightItem((prev) => prev.filter((item) => !item.checked))
    }


    return (
        <div className="w-full h-screen bg-orange-100 flex items-center justify-center">

            <div className="flex items-center gap-8">

                <div className="w-[200px] h-[300px] bg-amber-700 rounded-xl shadow-lg text-white flex flex-col justify-center items-start p-4">
                    {leftItem.map((item) => (
                        <label key={item.id} className="flex gap-2 items-center mb-2">
                            <input type="checkbox" checked={item.checked} onChange={() => handleCheck(item.id, "left")} />
                            {item.value}
                        </label>
                    ))}
                </div>

                <div className="flex flex-col gap-4">
                    <button className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md  hover:bg-amber-600 hover:text-white transition duration-300" onClick={moveToRight}>
                        <FaLongArrowAltRight size={20} />
                    </button>

                    <button className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md  hover:bg-cyan-700 hover:text-white transition duration-300" onClick={moveToLeft}>
                        <FaLongArrowAltLeft size={20} />
                    </button>
                </div>

                {/* Right Card */}
                <div className="w-[200px] h-[300px] bg-cyan-700 rounded-xl shadow-lg text-white flex flex-col justify-center items-start p-4">
                    {rightItem.map((item) => (
                        <label key={item.id} className="flex gap-2 items-center mb-2" >
                            <input type="checkbox" checked={item.checked}
                                onChange={() => handleCheck(item.id, "right")} />
                            {item.value}
                        </label>
                    ))}
                </div>

            </div>

        </div>
    )
}

export default App
