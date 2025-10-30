const inputField=document.querySelector('input')
const button=document.querySelector('button')
const p=document.querySelector('.output-container')
let num
inputField.addEventListener('input',(e)=>{
    num= parseInt(e.target.value)
    // console.log(inputField.value);
})

button.addEventListener('click',e=>{
    let i=0
    if(Number.isInteger(num))
        while(i<num){
          p.innerHTML+= i+1+' '
           i++
        }
    else
        console.log('Please input a number');

   p.innerHTML+='\n'
})

// LEARNING D-1
//BigInt
// Number.MAX_SAFE_INTEGER
//check input value entered will work for normal size of Integer or bigint use krna (javascript normally jyada bare number k saath arthimatic operation nhi perform kr pati) 
//Try to use maths logic for accumulation output, isse loop pr kamm/negligible depend rhenge aur time complexity O(n) s O(1) ho jayegi