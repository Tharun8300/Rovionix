const fs=require('node:fs'),path=require('node:path');
const files=['industry-retail.html','industry-education.html','industry-professional.html','industry-manufacturing.html','website-design.html','website-development.html','website-hosting.html','ongoing-support.html','index.html','about.html','services.html','contact.html','industries.html','insights.html','careers.html','insight-website-planning.html','insight-hosting-basics.html','insight-b2b-website.html','business.css','business.js','robots.txt','sitemap.xml','site.js','index-CLcclCoc.css','rovionix-logo.jpeg','favicon-48.png','favicon-192.png'];
const output=path.join(__dirname,'dist');
const photos={design:16129705,development:6804581,hosting:5480781,support:7414106,retail:8386656,education:8617741,professional:7433859,manufacturing:13974251,planning:33433704,'hosting-guide':19554898,'b2b-guide':8069749};
async function build(){
 fs.mkdirSync(path.join(output,'images'),{recursive:true});
 for(const file of files)fs.copyFileSync(path.join(__dirname,file),path.join(output,file));
 for(const [name,id] of Object.entries(photos)){
  const source=path.join(__dirname,'images',name+'.jpg'),dest=path.join(output,'images',name+'.jpg');
  if(fs.existsSync(source)){fs.copyFileSync(source,dest);continue;}
  const response=await fetch('https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&w=1200');
  if(!response.ok)throw Error('Could not download '+name+' ('+response.status+')');
  const bytes=Buffer.from(await response.arrayBuffer());
  if(bytes[0]!==0xff||bytes[1]!==0xd8)throw Error('Unexpected image format: '+name);
  fs.writeFileSync(dest,bytes);
 }
 console.log('ROVIONIX website built in dist');
}
build().catch(error=>{console.error(error);process.exitCode=1;});
