import crypto from 'crypto';
import { loadLinks , getLinkByShortCode , insertShortLink } from '../models/shortener.model.js';

export const getShortenerPage = async (req,res)=>{
   try{
      const links = await loadLinks();
      return res.render("index" , {links , hosts:req.host })
   }catch(error){
      console.error(error);
      return res.status(500).send("Internal server error")
   }
}
export const postURLShortener = async(req , res)=>{
    try{
      const {url , shortCode} = req.body;
      console.log(req)
      const finalShortCode = shortCode || crypto.randomBytes(4).toString("hex");

   
    const link = await getLinkByShortCode(shortCode)       
    if(link){
        return res.status(400).send("Short Code already exists. Please choose another ") 
    }
    
    await insertShortLink({url , shortCode : finalShortCode });
    return res.redirect("/")
    
    }catch(error){
          console.error(error);
          return res.send("error")
    }
}
export const redirectToShortLink = async (req, res)=>{
    try{
      const {shortCode} = req.params;
    
    const link = await getLinkByShortCode(shortCode);
      if(!link) return res.status(404).send("404 error occured");
      return res.redirect(link.url);
    }catch(error){
        console.error(error);
        return res.status(500).send("Internal server error");
    }
}
