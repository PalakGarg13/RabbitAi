import {useState} from "react"
import axios from "axios"

function App(){

const [file,setFile] = useState(null)
const [email,setEmail] = useState("")
const [status,setStatus] = useState("")

const uploadFile = async () => {

const formData = new FormData()

formData.append("file",file)
formData.append("email",email)

setStatus("Uploading...")

try{

await axios.post("http://localhost:5000/api/analyze",formData)

setStatus("Email sent successfully")

}catch{

setStatus("Error occurred")

}

}

return(

<div style={{padding:40}}>

<h1>Sales Insight Automator</h1>

<input type="file" onChange={(e)=>setFile(e.target.files[0])}/>

<br/><br/>

<input
placeholder="Enter email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<br/><br/>

<button onClick={uploadFile}>
Generate Summary
</button>

<p>{status}</p>

</div>

)

}

export default App