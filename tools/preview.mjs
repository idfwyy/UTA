// Optional portable review copy of the production build. Vite remains the source of truth.
import fs from 'node:fs'
const html=fs.readFileSync('dist/index.html','utf8')
const output=process.argv[2]||'dist/Library-Mall-Pilot.html'
const content=html.replace(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/,(_,src)=>{
 let script=fs.readFileSync('dist/'+src,'utf8')
 for(const path of fs.readdirSync('dist/assets')){
 if(path.endsWith('.js'))continue
 const bytes=fs.readFileSync('dist/assets/'+path).toString('base64')
 script=script.replaceAll('new URL("'+path+'",import.meta.url).href','"data:application/octet-stream;base64,'+bytes+'"')
 }
 return '<script type="module">'+script.replaceAll('</script','<\\/script')+'</script>'
})
if(content===html)throw Error('Expected Vite entry missing')
fs.writeFileSync(output,content)
