{\rtf1\ansi\ansicpg1252\cocoartf1671\cocoasubrtf600
{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww10800\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ useState \} from "react";\
\
export default function Home() \{\
  const [email, setEmail] = useState("");\
  const [message, setMessage] = useState("");\
\
  const sendMagicLink = async () => \{\
    setMessage("Sending magic link...");\
\
    const res = await fetch("/api/sendMagicLink", \{\
      method: "POST",\
      headers: \{ "Content-Type": "application/json" \},\
      body: JSON.stringify(\{ email \}),\
    \});\
\
    const data = await res.json();\
\
    if (data.ok) \{\
      setMessage("Check your email for the login link.");\
    \} else \{\
      setMessage("Error sending email. Try again.");\
    \}\
  \};\
\
  return (\
    <div className="container">\
      <h1>Lifemap</h1>\
      <h3>Your Personal Identity Engine</h3>\
\
      <input\
        type="email"\
        placeholder="Enter your email"\
        value=\{email\}\
        onChange=\{(e) => setEmail(e.target.value)\}\
      />\
\
      <button onClick=\{sendMagicLink\}>Send Login Link</button>\
\
      <p>\{message\}</p>\
    </div>\
  );\
\}\
}