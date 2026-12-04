const fs=require('fs');fs.rmSync('public',{recursive:true,force:true});fs.mkdirSync('public');
for(const f of ['index.html','about.html','privacy.html','terms.html','contact.html','robots.txt','404.html','sitemap.xml','_headers','ads.txt'])if(fs.existsSync(f))fs.copyFileSync(f,'public/'+f);
console.log('Built public/');
