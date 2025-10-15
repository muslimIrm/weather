"use client"
import axios from "axios";
import { useEffect, useState } from "react";
const url = `http://api.weatherapi.com/v1/forecast.json`
const key = 'a58e379e4d314106b6f93709250410'
const GetData = (q) => {
    const [data, setData] = useState([])
    console.log(q)
    const days = 5
    useEffect(() => {
        const getData = async () => {
            if (q != "0,0") {
                const u = `${url}?key=${key}&q=${q}&days=${days}`
                console.log("url+", u)
                const res = await axios.get(u)
                setData(res.data)
            }

            

        }
        getData()
    }, [q])

    return data
}

export default GetData