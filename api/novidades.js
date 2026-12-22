// API oficial accounts.locations.localPosts.list (Vercel). Sem credenciais, responde [].
export default async function handler(req,res){
const e=process.env;if(!e.GOOGLE_REFRESH_TOKEN)return res.status(200).json([]);
try{
const t=await(await fetch("https://oauth2.googleapis.com/token",{method:"POST",body:new URLSearchParams({client_id:e.GOOGLE_CLIENT_ID,client_secret:e.GOOGLE_CLIENT_SECRET,refresh_token:e.GOOGLE_REFRESH_TOKEN,grant_type:"refresh_token"})})).json();
const r=await fetch(`https://mybusiness.googleapis.com/v4/accounts/${e.GOOGLE_BUSINESS_ACCOUNT_ID}/locations/${e.GOOGLE_BUSINESS_LOCATION_ID}/localPosts?pageSize=6`,{headers:{Authorization:"Bearer "+t.access_token}});
if(!r.ok)throw new Error(r.status);
const d=await r.json();res.setHeader("Cache-Control","s-maxage=3600, stale-while-revalidate");
res.status(200).json((d.localPosts||[]).map(p=>({texto:p.summary||"",data:p.createTime,link:p.searchUrl,imagem:p.media?.[0]?.googleUrl})));
}catch(err){console.error(err.message);res.status(502).json([])}}
