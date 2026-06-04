import React from 'react'
import { IoSparklesOutline} from "react-icons/io5";
import { HiOutlineMicrophone } from "react-icons/hi2";
import { HiOutlineSparkles } from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";
import { HiOutlineCodeBracket,HiOutlineBolt } from "react-icons/hi2";
import image from '../assets/image.png';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import axios from 'axios';
import { ServerUrl } from '../App';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Login = ({setUser}) => {
    
        const navigate=useNavigate();
    
        const FEATURES=[
          {
              icon:<HiOutlineMicrophone/>,
              title:"Voice AI",
               desc:"Natural real-time voice conversations."
          },

          {
              icon:<HiOutlineSparkles/>,
               title:"Smart Navigation",
               desc:"Naviagte pages using voice commands and AI guidance."
              
          },

          {
             icon:<HiOutlineCodeBracket/>,
             title:"Easy Integration",
             desc:"Add assitant using one script tag."
          },
          {
             icon:<HiOutlineBolt/>,
             title:"Fast Responses",
              desc:"Optimized Gemini AI responses "
          }
        ];

         const handleLogin=async()=>{
            try{
                const result=await signInWithPopup(auth,provider);
                 
                const {displayName,email}=result.user;
                 const res=await axios.post(ServerUrl+"/api/auth/google",{name:displayName,email},{withCredentials:true});
                   setUser(res.data);
                   toast.success("Login Succ..")
                   navigate("/");
            }catch(error){
                  toast.error("Login failed..");
                console.log(error);
            }
         }
  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-50 via-white to-emerald-50 overflow-hidden'>
        <div className='max-w-7xl mx-auto px-6 py-16 lg:py-24'>
              
              <div className='grid lg:grid-cols-2 gap-16 items-center'>
                    {/* {left} */}
                    <div>
                        <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-200 bg-purple-100 text-purple-800 text-sm font-medium'>
                                 <IoSparklesOutline/>
                                AI Voice Assistant Platform
                        </div>
                        <h1 className='mt-8 text-5xl lg:text-7xl font-black leading-tight text-[#081028]'>Build AI Assistants
                               
                                 <span className='block text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-emerald-500'>For any 
                                  Website</span>
                        </h1>
                        <p className='mt-8 text-lg text-[#475569] leading-8 max-w-2xl'>
                            Create customize AI voice assistants  that talk,guide user,and integrate into any website instantly. No coding required. Just a few clicks and your assistant is ready to go!
                        </p>

                            <button onClick={handleLogin} className='mt-10 h-16 px-8 rounded-2xl bg-gradient-to-r from-purple-500 to-emerald-500 text-white text-lg font-semibold flex items-center gap-4 shadow-[0_20px_80px_rgba(139,92,246,0.25)] hover:scale-[1.02] transition cursor-pointer'>
                                <FcGoogle className='text-3xl bg-white rounded-full' />
                                Sign in with Google
                            </button>

                            <p className='mt-4 text-sm text-[#475569]'>
                              Free plan includes 200 AI responses..
                            </p>

                    </div>

                    {/* {right} */}
                     <div className='relative'>

    <div className='absolute inset-0 bg-gradient-to-r from-purple-200/50 to-emerald-200/40 blur-[120px]'></div>

    <div className='relative rounded-[40px] border border-black/5 bg-white shadow-[0_20px_80px_rgba(0,0,0,0.06)] p-8 overflow-hidden'>

        <div className='flex items-center justify-between'>

            <div>
                <h2 className='mt-2 text-3xl font-bold text-[#081028]'>
                    Features
                </h2>
            </div>

            <div className='w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-emerald-500 flex items-center justify-center shadow-[0_20px_80px_rgba(139,92,246,0.25)] p-3'>
                <img
                    src={image}
                    alt="image"
                    className='w-full h-full object-cover'
                />
            </div>

        </div>

         <div className='mt-6 space-y-4'>

    {
        FEATURES.map((feature, index) => (

            <div
                key={index}
                className='flex items-start gap-4 rounded-2xl bg-[#f8fafc]/80 border border-black/5 px-4 py-4'
            >

                <div className='w-12 h-12 min-w-12 rounded-xl bg-gradient-to-r from-purple-500 to-emerald-500 flex items-center justify-center shadow-[0_10px_30px_rgba(139,92,246,0.25)]'>

                    <div className='text-white text-lg'>
                        {feature.icon}
                    </div>

                </div>

                <div>

                    <h3 className='text-lg font-bold text-[#081028]'>
                        {feature.title}
                    </h3>

                    <p className='mt-1 text-[15px] leading-6 text-[#475569]'>
                        {feature.desc}
                    </p>

                </div>

            </div>

        ))
    }

</div>

    </div>

</div>
              </div>
        </div>
    </div>
  )
}

export default Login
