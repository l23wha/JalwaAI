(function(){

     //user Data

      const script=document.currentScript;

      const userId=script?.dataset?.userId;

   
      const theme="dark";

      const assistantConfig=null;

      // load css

       const link=document.createElement("link");

       link.rel="stylesheet";

       link.href="http://localhost:5173/assistant.css";

       document.head.appendChild(link);


       //create popup

       const popup=document.createElement("div");

       popup.className=`Jalwa-pupup theme-${theme}`

       popup.innerHTML=`
          <div class="Jalwa-overlay"></div>
          <div class="Jalwa-content">
          
             <div class="Jalwa-top">
              
             
                <div class="Jalwa-orb-glow">
                  <div class="Jalwa-orb">
                  
                  
                  </div>
                </div>

             </div>
          
          </div>
       
       `;




})();