const fs=require('node:fs'),path=require('node:path');
const files=['industry-retail.html','industry-education.html','industry-professional.html','industry-manufacturing.html','website-design.html','website-development.html','website-hosting.html','ongoing-support.html','index.html','about.html','services.html','contact.html','industries.html','insights.html','careers.html','insight-website-planning.html','insight-hosting-basics.html','insight-b2b-website.html','business.css','business.js','robots.txt','sitemap.xml','site.js','index-CLcclCoc.css','rovionix-logo.jpeg','favicon-48.png','favicon-192.png'];
const output=path.join(__dirname,'dist');fs.mkdirSync(output,{recursive:true});
for(const file of files)fs.copyFileSync(path.join(__dirname,file),path.join(output,file));
fs.cpSync(path.join(__dirname,'images'),path.join(output,'images'),{recursive:true});
console.log('ROVIONIX website built in dist');
