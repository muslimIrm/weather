"use client"
import { use, useEffect, useState } from "react"
import GetData from "./GETdataCom"
export default function Home() {
  const [localPostion, setLocalPositon] = useState({ latitude: 0, longitude: 0 })
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(success, null)

  }, [])

  const success = (postion) => {
    setLocalPositon({ latitude: postion.coords.latitude, longitude: postion.coords.longitude })

  }

  const d = GetData(`${localPostion.latitude},${localPostion.longitude}`)
  const [data, setData] = useState([])
  useEffect(() => {
    setData(d)

  }, [d])
  console.log("d", d)
  console.log("length", data.length != 0)

  const f = (d) => {
    let content = d
    console.log(content)
    const co = content.map((d, i) => {
      console.log("i", i)
      return <div key={i} className="flex items-center justify-center flex-col !gap-3 bg-neutral-500/30 backdrop-blur-md !px-3 !py-2 rounded-2xl h-46">
        <h1 className="text-xl">{d[i].date}</h1>
        <p>درجة الحرارة الصغرى: <span>{d[i].day.maxtemp_c}&deg;</span></p>
        <p>درجة الحرارة الكبرى: <span>{d[i].day.mintemp_c}&deg;</span></p>
        <p>متسوط الحرارة:<span>{d[i].day.avgtemp_c}</span>&deg;</p>
        <p>سرعة الرياح(كم/س): <span>{d[i].day.maxwind_kph}</span></p>
      </div>
    }
    )
    console.log(co)

  }

  return (
    <div className="relative max-w-dvw overflow-hidden min-w-dvw h-dvh">
      <img src="/bg.jpg" className=" -z-1 absolute top-0 left-0 w-full !bg-cover !bg-center bg-no-repeat min-w-[900px] h-full" />
      <div className="w-full"></div>
      <div className="!w-[95%] md:!w-[90%] lg:!w-[88%] xl:!w-[85%] !mx-auto !my-0 !h-full">
        <div className="w-full flex flex-col !gap-4 items-center justify-center !h-full">
          <div className="flex !gap-3 max-md:flex-col-reverse items-center justify-center w-full">
            <div className="flex max-w-100 items-center justify-center !gap-4 flex-wrap max-md:!gap-2">
              {
                data.length != 0 ? data.forecast.forecastday.map((d, i) => {
                  if (i != 0) {
                    return (
                      <div key={i} className="flex items-center justify-center flex-col !gap-3 max-md:!gap-2 h-auto bg-neutral-500/30 backdrop-blur-md !px-3 !py-2 rounded-2xl max-md:!px-2 max-md:!py-1">
                        <h1 className="text-lg font-bold">{d.date}</h1>
                        <p className="max-md:text-xs font-bold">درجة الحرارة الصغرى: <span>{d.day.maxtemp_c}&deg;</span></p>
                        <p className="max-md:text-xs font-bold">درجة الحرارة الكبرى: <span>{d.day.mintemp_c}&deg;</span></p>
                        <p className="max-md:text-xs font-bold">متسوط الحرارة:<span>{d.day.avgtemp_c}</span>&deg;</p>
                        <p className="max-md:text-xs font-bold">سرعة الرياح(كم/س): <span>{d.day.maxwind_kph}</span></p>
                      </div>)
                  }
                }
                )
                  :
                  <div></div>
              }

            </div>
            <div dir="rtl" className="flex flex-col !gap-3 bg-neutral-500/30 backdrop-blur-md !px-7 !py-3 rounded-2xl max-md:!px-4 max-md:!py-2 max-md:!gap-2">
              <h1 className=" max-md:text-xl text-2xl font-bold">المنطقة: <span>{data.length != 0 ? data.location.region : ""}</span></h1>
              <p className="max-md:text-sm font-bold">درجة الحرارة : <span>{data.length != 0 ? data.current.temp_c : "0"}&deg;</span></p>
              <p className="max-md:text-sm font-bold">درجة الحرارة المحسوسة : <span>{data.length != 0 ? data.current.feelslike_c : "0"}&deg;</span></p>
              <p className="max-md:text-sm font-bold">سرعة الرياح(كم/س): <span>{data.length != 0 ? data.current.wind_kph : "0"}كم</span></p>
              <p className="max-md:text-sm font-bold">اتجاه الرياح(بالدرجة): <span>{data.length != 0 ? data.current.wind_kph : "0"}كم</span></p>
              <p className="max-md:text- font-bold">الرطوبة: <span>{data.length != 0 ? data.current.wind_degree : "0"} &deg;</span></p>
              <p className="max-md:text-sm font-bold">الغيوم:<span>{data.length != 0 ? data.current.cloud : "0"}%</span></p>
            </div>

          </div>
          <div className="flex items-center justify-center flex-wrap">

          </div>
        </div>
      </div>

    </div>
  );
}
