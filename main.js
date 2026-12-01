const form=document.querySelector("#reportForm");
const photoInput=document.getElementById("photo");
const errSpan=document.querySelector(".photo-err");
const errCat=document.querySelector(".cat-err");
const errlga=document.querySelector(".lga-err");
const errgps=document.querySelector(".gps-err");
const catInput=document.getElementById("category");
const lgaInput=document.getElementById("lga");
const submit=document.querySelector(".submit");
const gps=document.querySelector("#gpsBtn");
const longitude=document.querySelector("#lng");
const latitude=document.querySelector("#lat");
const ticket=document.querySelector(".Unitik");
let button="";
let password="";

form.addEventListener('submit', (e)=>{
     e.preventDefault();

          if(photoInput.value === ""  ){
          errSpan.textContent="Can't leave this empty";
          }else if(catInput.value === "" ){
            errCat.textContent="Can't leave this empty";
          }else if(lgaInput.value === ""){
            errlga.textContent="Can't leave this empty";
          }

});

   submit.addEventListener("click", (e)=>{
    e.preventDefault();

    if(photoInput.value !== "" && catInput.value !== "" && lgaInput.value !=="" && 
      longitude.value!==" " && latitude.value!==""){
        submit.textContent="submitted"
    
        const randomLetter=()=>{
         const generate="AbCdEFgHiJkoLnoPQrStuvWxYZ0123456789";
         let result="SF-"
        for(let i=0; i<=6; i++){
          result+=(generate.charAt(Math.floor(Math.random()*generate.length)));
        } return result
};
       password=randomLetter();
     ticket.textContent=`Report is submitted. Ticket Id: ${password}`;
     }else {
        submit.textContent="Submit Report";

        if(photoInput.value === ""){
          errSpan.textContent="Can't leave this empty";
        }else if(catInput.value === ""){
          errCat.textContent="Can't leave this empty";
        }else if(lgaInput.value === ""){
          errlga.textContent="Can't leave this empty";
        }else if(gps.value===""){
           errgps.textContent="Can't leave this empty either!";
        }
      }
       if(submit.textContent==="submitted" && gps.textContent==="Location gotten"){
            submit.disabled=true;
            gps.disabled=true;
       }
});

 photoInput.addEventListener('change', (e)=>{
     e.preventDefault();
   
    if(photoInput.value !== ""){
        errSpan.textContent=" ";
    }
 });

  catInput.addEventListener('change', (e)=>{
     e.preventDefault();
   
    if(catInput.value !== ""){
        errCat.textContent=" ";
    }
 });

  lgaInput.addEventListener('change', (e)=>{
     e.preventDefault();
   
    if(lgaInput.value !== ""){
        errlga.textContent=" ";
    }
 });

// FOR gpsBtn
gps.addEventListener("click", (e)=>{
  gps.textContent="Getting location....";

  navigator.geolocation.getCurrentPosition(
    (position)=>{
      latitude.value=position.coords.latitude;
      longitude.value=position.coords.longitude;

      gps.textContent="Location gotten";
      errgps.textContent=" ";
        console.log(latitude.value);
        console.log(longitude.value);
    }, (error)=>{
      gps.textContent="Get Location"
      errgps.textContent="Turn on your location and try again";
      console.log(error.code, error.message);
    }
  )
});


async function fetchApi(){
  try{
    const response=await fetch("")
    const data= await response.JSON();
     console.log(response);
  }catch (error){
    console.error(error)
  }
}

// let name="AbcdeFghiJkoLnopQrstuvWxyz0123456789"
// console.log(name.charAt(Math.floor(Math.random()*name.length)))


// const randomLetter=()=>{
//     const generate="AbcdeFghiJkoLnopQrstuvWxyz0123456789";
//        let result="SF-"
//         for(let i=0; i<=6; i++){
//           result+=(generate.charAt(Math.floor(Math.random()*generate.length)));
//         } return result
// }
//      console.log(randomLetter())
