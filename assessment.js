// Only for local dev and preview. Do not deploy this as an unauthenticated public proxy.
export function install(server) {
  server.middlewares.use('/api/assessment', async (req, res) => {
    res.setHeader('Content-Type','application/json')
    res.setHeader('Cache-Control','no-store')
    const fail = status => { res.statusCode=status; res.end('{}') }
    const host = req.headers.host || ''
    if (!/^(localhost|127\.0\.0\.1|\[::1\]):\d+$/.test(host) ||
        !['::1','127.0.0.1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress) ||
        req.headers.origin !== 'http://' + host ||
        req.method !== 'POST' || req.headers['content-type'] !== 'application/json') return fail(403)
    const key = process.env.GEMINI_API_KEY
    if (!key) return fail(503)
    if (req.headers['x-assessment-check'] === '1') {
      res.end(JSON.stringify({ready:true}))
      return
    }
    try {
      let size=0
      const chunks=[]
      for await (const chunk of req) {
        size += chunk.length
        if(size>7500000) return fail(413)
        chunks.push(chunk)
      }
      const {parts}=JSON.parse(Buffer.concat(chunks).toString('utf8'))
      if(!Array.isArray(parts) || !parts.length || parts.length>3) return fail(400)
      const safe=parts.map(part=>{
        if(typeof part.text==='string')return {text:part.text}
        if(typeof part.inline_data?.data!=='string')throw new Error()
        return {inline_data:{mime_type:'application/pdf',data:part.inline_data.data}}
      })
      const response=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',{
        method:'POST',redirect:'error',signal:AbortSignal.timeout(45000),
        headers:{'Content-Type':'application/json','x-goog-api-key':key},
        body:JSON.stringify({contents:[{parts:safe}]})
      })
      if(!response.ok)return fail(502)
      const result=await response.json()
      const text=result.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('')
      if(!text)return fail(502)
      res.end(JSON.stringify({text}))
    } catch { fail(502) }
  })
}
