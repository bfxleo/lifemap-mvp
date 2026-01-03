{\rtf1\ansi\ansicpg1252\cocoartf1671\cocoasubrtf600
{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww10800\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ useState \} from "react";\
import \{ requireAuth \} from "../components/AuthGuard";\
\
function Journal() \{\
  const [entry, setEntry] = useState("");\
  const [result, setResult] = useState("");\
\
  const analyze = async () => \{\
    setResult("Analyzing...");\
    const res = await fetch("/api/analyze", \{\
      method: "POST",\
      headers: \{ "Content-Type": "application/json" \},\
      body: JSON.stringify(\{ text: entry \}),\
    \});\
\
    const data = await res.json();\
    setResult(data.result);\
  \};\
\
  return (\
    <div className="container">\
      <h1>Journal</h1>\
\
      <textarea\
        rows="8"\
        value=\{entry\}\
        placeholder="Write your thoughts here..."\
        onChange=\{(e) => setEntry(e.target.value)\}\
      />\
\
      <button onClick=\{analyze\}>Analyze Identity</button>\
\
      <pre className="output">\{result\}</pre>\
    </div>\
  );\
\}\
\
export default requireAuth(Journal);\
}