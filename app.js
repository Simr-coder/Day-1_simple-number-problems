/*//  Print Numbers from 1 to N
// const s=process.stdin.read(5)
process.stdin.addListener('data',(arg)=>{
    let num=+arg.toString()
    let i=0
    if(Number.isInteger(num))
        while(i<num){
           process.stdout.write(i+1+' ')
           i++
        }
    else
        console.log('Please input a number');

    process.stdout.write('\n')
})*/


/*// Print Numbers from N to 1 without changing the loop condition of above question 
process.stdin.addListener('data',(arg)=>{
    let num=+arg.toString()
    let i=0
    if(Number.isInteger(num))
        while(i<num){
           process.stdout.write(num-i+' ')
           i++
        }
    else
        console.log('Please input a number');

    process.stdout.write('\n')
    })*/
  
    
/*// Print All Even Numbers from 1 to N
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       if(Number.isInteger(num))
           while(i<num){  //s1
            if((i+1)%2==0)
              process.stdout.write((i+1)+' ')
              i++
           }
        //    while(i<(num >>> 1)){ //s2
        //       process.stdout.write(2*(i+1)+' ')
        //       i++
        //    }
       else
           console.log('Please input a number');
    
       process.stdout.write('\n')

})*/


/*// Sum of First N Natural Numbers
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       let sum=0
       if(Number.isInteger(num))
           while(i<num){  
              sum+=i+1
              i++
           }

       else
           console.log('Please input a number');
    
       process.stdout.write(sum+'\n')

})*/


/*//Product (Factorial) of N
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       let fact=1
       if(Number.isInteger(num))
           while(i<num){  
              fact*=(i+1)
              i++
           }

       else
           console.log('Please input a number');
    
       process.stdout.write(fact+'\n')

})*/


/*//Sum of All Even Numbers up to N
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       let sum=0
       if(Number.isInteger(num))
           while(i<num){ 
             if((i+1)%2==0)
              sum+=i+1
              i++
           }

       else
           console.log('Please input a number');
    
       process.stdout.write(sum+'\n')

})*/


/*//Print Squares of Numbers from 1 to N
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       if(Number.isInteger(num))
           while(i<num){ 
              process.stdout.write(`${(i+1)**2} `);
              i++
           }

       else
           console.log('Please input a number');
    
       process.stdout.write('\n')

})*/
