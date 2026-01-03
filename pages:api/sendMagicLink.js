{\rtf1\ansi\ansicpg1252\cocoartf1671\cocoasubrtf600
{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww10800\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import emailjs from "@emailjs/nodejs";\
import crypto from "crypto";\
\
export default async function handler(req, res) \{\
  const \{ email \} = req.body;\
\
  // 1. Generate a random login token\
  const token = crypto.randomBytes(32).toString("hex");\
\
  // 2. Create the link the user will click\
  const loginLink = `$\{process.env.APP_URL\}/verify?token=$\{token\}`;\
\
  // 3. Send email using EmailJS\
  try \{\
    await emailjs.send(\
      process.env.EMAILJS_SERVICE_ID,\
      process.env.EMAILJS_TEMPLATE_ID,\
      \{\
        login_link: loginLink,\
        to_email: email,\
      \},\
      \{\
        publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,\
        privateKey: "unused",\
      \}\
    );\
\
    // 4. Return success\
    return res.status(200).json(\{ ok: true \});\
  \} catch (error) \{\
    console.error("Email error:", error);\
    return res.status(500).json(\{ ok: false, error \});\
  \}\
\}\
}