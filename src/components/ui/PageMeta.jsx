import { useEffect } from 'react'
export default function PageMeta({title,description}){
 useEffect(()=>{
  document.title=title+' | NOIR'
  const setMeta=(selector,attribute,value)=>{
   let element=document.head.querySelector(selector)
   if(!element){element=document.createElement('meta');if(selector.includes('property='))element.setAttribute('property',selector.match(/property="([^"]+)"/)[1]);else element.setAttribute('name',selector.match(/name="([^"]+)"/)[1]);document.head.appendChild(element)}
   element.setAttribute('content',value)
  }
  setMeta('meta[name="description"]','name',description)
  setMeta('meta[property="og:title"]','property',title+' | NOIR')
  setMeta('meta[property="og:description"]','property',description)
 },[title,description])
 return null
}
