import User from "../Models/User.model.js";



export const getCurrentUser=async(req,res)=>{
    try{
         const user=await User.findById(req.userId);   

              if(!user){
                return res.status(404).json({message:"User not found"});
              }
            return   res.status(200).json({user});
    }catch(error){
        res.status(500).json({message:`getCurrentUser error ${error.message}`});
    }

}




export const saveAssistant=async (req,res)=>{

    try{
        const {
         assistantName,
         businessname,
         businessType,
         businessDescription,
         tone,
         theme,
         geminiApiKey,
         pages,
        }=req.body;

        const user=await User.findById(req.userId);

         if(!user){
            return res.status(404).json({message:"Failed to get current"});
         }

         user.assistantName=assistantName;
         user.businessName=businessname;
         user.businessType=businessType;
          user.businessDescription=businessDescription
          user.tone=tone;
          user.theme=theme;
         
          user.pages=pages;

          if(geminiApiKey){
             user.geminiApiKey=geminiApiKey;
          }

           user.geminiStatus="active";
            user.pages=pages||[];

            user.isSetupComplete=true;

            await user.save();

             return res.status(200).json({message:"Assistant saved successfully",user});


    }catch(err){
       console.log(err);
        return res.status(500).json({message:"Failed to saved.."})
    }
}



