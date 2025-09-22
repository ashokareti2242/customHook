import { useEffect, useState } from "react";

export function useCounter(icount, step, c) {
    var [count, setCount] = useState(icount)
    useEffect(() => {
        if (window.localStorage.getItem(`count${c}`)) {
            setCount(+window.localStorage.getItem(`count${c}`))
        }
        else {
            window.localStorage.setItem(`count${c}`, icount)
        }
    }, [])

    function incCount() {
            setCount((cv) => {
                return cv + step
         }) 
    }
    useEffect(() => {
        window.localStorage.setItem(`count${c}`, count)
        document.title=`count${c}:${count}`
    }, [count, step])
    function decCount() {
        setCount(count - step);

    }
    return [count, incCount, decCount]
}