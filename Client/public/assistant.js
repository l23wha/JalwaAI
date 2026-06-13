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




})();