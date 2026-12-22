const fs = require('node:fs')
const path = require('node:path')
const output = path.join(__dirname, 'dist')
fs.mkdirSync(output, {recursive:true})
const pages = ['index','about','services','parts','contact','ac','fridge','washer','oven']
for (const name of [...pages.map(p=>p+'.html'),'style.css','app.js','business-config.js']) {
  fs.copyFileSync(path.join(__dirname,name),path.join(output,name))
}
fs.cpSync(path.join(__dirname,'images'),path.join(output,'images'),{recursive:true})
// This host serves the shop site, not the desktop SQLite service.
fs.writeFileSync(path.join(output,'health.json'),JSON.stringify({ok:true,bookings:false,mode:'whatsapp'}))
