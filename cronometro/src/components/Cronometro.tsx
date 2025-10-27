import { useEffect, useState } from "react"
import Alert from "./Alert"

type AlertProps={
    message:string
    style:string
}
type LabsProps={
  segundo:number
  milisegundo:number
  minuto:number
}
export default function Cronometro() {
  const [miliSegundo, setMiliSegundo] = useState<number>(0)
  const [segundo, setSegundo] = useState<number>(0)
  const [minuto, setMinuto] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const [alert,setAlert]=useState<boolean>(false)
  const [messageAlert,setMessageAlert]=useState<AlertProps>({message:'',style:''})
  const [saveLabs,setSaveLabs]=useState<LabsProps[]|[]>([])

  const handleStart = () => {
    setIsRunning(!isRunning)
  }
  const handleSaveLabs=()=>{
    setSaveLabs([...saveLabs,{minuto,segundo,milisegundo:miliSegundo}])
  }
  const restart = () => {
    if (!isRunning) {
      setMiliSegundo(0)
      setSegundo(0)
      setMinuto(0)
      setIsRunning(false)
      return;
    }
    else{
      setAlert(true)
      setMessageAlert({message:"Debe pausar el cronometro antes de reiniciar",style:'bg-red-200 text-red-500 px-2 py-1 rounded-lg'})
      setTimeout(()=>{
        setAlert(false)
      },2000)
    }
  }
  const handleTime = () => {
    if (isRunning) {
      if (miliSegundo < 60) {
        setTimeout(() => {
          setMiliSegundo(miliSegundo + 1)
        }, 10)
      }
      if (miliSegundo === 60) {
        setMiliSegundo(0)
        setSegundo(segundo + 1)
      }
      if (segundo === 60) {
        setSegundo(0)
        setMinuto(minuto + 1)
      }
    }
  }
  useEffect(() => {
    handleTime()
  }, [miliSegundo, isRunning])

  return (
    <div className="bg-gray-100 h-screen flex flex-col justify-center items-center gap-3">
      <div className="h-10">
        {alert&&(
          <Alert message={messageAlert.message} style={messageAlert.style}></Alert>
        )}
      </div>
      <h1 className="text-2xl font-bold text-gray-400">Cronometro</h1>
      <div className="size-60  flex flex-col justify-center items-center rounded-full  shadow-lg bg-white/50">
        <p className="text-3xl text-gray-400">{minuto.toString().length === 1 ? `0${minuto}` : minuto}:{segundo.toString().length === 1 ? `0${segundo}` : segundo}:{miliSegundo.toString().length === 1 ? `0${miliSegundo}` : miliSegundo}</p>
      </div>
      
      <div className=" flex gap-3 px-1">
        <button className="border px-2 py-1 rounded-md border-gray-400 text-gray-500 cursor-pointer hover:scale-105 transition-all duration-300" onClick={handleStart}>{isRunning ? "Pausar" : "Iniciar"}</button>
        <button className={isRunning?"border px-2 py-1 rounded-md border-gray-400 text-gray-500 cursor-not-allowed hover:scale-105 transition-all duration-300":"border px-2 py-1 rounded-md border-gray-400 text-gray-500 cursor-pointer hover:scale-105 transition-all duration-300"  } onClick={restart}>Reiniciar</button>
        <button className="border px-2 py-1 rounded-md border-gray-400 text-gray-500 cursor-pointer hover:scale-105 transition-all duration-300" onClick={handleSaveLabs}>Guardar lab</button>
      </div>
      <div className="grid grid-cols-4 gap-1 w-70">
        {
          saveLabs.map((lab,index:number)=>(
            <div key={index} className="border rounded-lg border-gray-400 text-gray-400 flex px-1 shadow-lg">
              {lab.minuto.toString().length===1?`0${lab.minuto}`:lab.minuto}:{lab.segundo.toString().length===1?`0${lab.segundo}`:lab.segundo}:{lab.milisegundo.toString().length===1?`0${lab.milisegundo}`:lab.milisegundo}
            </div>
          ))
        }
      </div>
    </div>
  )
}
