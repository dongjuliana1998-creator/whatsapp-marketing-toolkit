'use strict'
// Pure transformations. Error keys are translated by the UI.
const kit = (() => {
  function number(raw) {
    const digits = raw.trim().replace(/[\s().-]/g,'').replace(/^\+/,'')
    if (!/^[1-9]\d{6,14}$/.test(digits)) throw Error('phone')
    return digits
  }
  function chat(raw, text) {
    return 'https://wa.me/' + number(raw) + (text ? '?text=' + encodeURIComponent(text) : '')
  }
  function template(text, samples) {
    if (!text.trim()) throw Error('empty')
    const pattern = /\{\{([1-9]\d*)\}\}/g
    if (/[{}]/.test(text.replace(pattern,''))) throw Error('brace')
    const keys = [...new Set(Array.from(text.matchAll(pattern),m=>m[1]))]
    if (keys.some((s,i)=>s!==String(i+1))) throw Error('order')
    const values = samples.trim() ? samples.split(/\r?\n/).map(s=>s.trim()) : []
    if (values.length !== keys.length || values.some(s=>!s)) throw Error('values')
    return {rendered:text.replace(pattern,(_,i)=>values[i-1]),values}
  }
  function buttons(raw, text, titles) {
    const to=number(raw)
    const choices=titles.split(/\r?\n/).map(t=>t.trim()).filter(Boolean)
    if (!text.trim() || [...text].length>1024) throw Error('body')
    if (!choices.length || choices.length>3 || choices.some(t=>[...t].length>20)
      || new Set(choices).size!==choices.length) throw Error('buttons')
    return {messaging_product:'whatsapp',to,type:'interactive',interactive:{
      type:'button',body:{text},action:{buttons:choices.map((title,i)=>({
        type:'reply',reply:{id:'choice_'+(i+1),title}
      }))}
    }}
  }
  return {number,chat,template,buttons}
})()
if (typeof module!=='undefined') module.exports=kit
