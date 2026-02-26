
const base_url = "https://v6.exchangerate-api.com/v6/eab921c28ba13b4078b37280/latest/USD";
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");

const dropdown = document.querySelectorAll(".dropdown select");
const button=document.querySelector("form button");
const msg=document.querySelector(".msg");
window.addEventListener("load",async (evt)=>{
   updateExchangeRate();
});
for(let select of dropdown){
for (currcode in countryList){
 let newoption=document.createElement("option");
 newoption.innerText=currcode;
 newoption.value=currcode;
 
 if(select.name=="from" && currcode=="USD"){
    newoption.selected="selected";
 } else if(select.name=="to" && currcode=="INR"){
    newoption.selected="selected";
 }
  select.append(newoption);
}
select.addEventListener("change",(evt)=>{
   updateflag(evt.target);
})
};
const updateflag=(element)=>{
   let currcode=element.value;
   let countrycode=countryList[currcode];
   let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
   let img=element.parentElement.querySelector("img");
   img.src=newsrc;
 
}
button.addEventListener("click",  (evt)=>{
   evt.preventDefault();
   updateExchangeRate();
 
})
const updateExchangeRate=async()=>{
    let amount=document.querySelector(" .amount input");
   let amtVal=amount.value;
 if(amtVal==" " || amtVal<1){
   amtVal=1;
   amount.value=1;
 };
 

 let response=await fetch(base_url);
 let data=await response.json();
 console.log(data.conversion_rates);
 
  let rate=data.conversion_rates[tocurr.value];
  console.log(rate);
  let fromrate=data.conversion_rates[fromcurr.value];

  
  let torate=data.conversion_rates[tocurr.value];
  console.log(fromrate);
  console.log(torate);
 let finalamt=amtVal*(torate/fromrate);
  
 msg.innerText=`${amtVal} ${fromcurr.value} = ${finalamt.toFixed(2)} ${tocurr.value}`; 
}