/*//Print all numbers divisible by 3 and 5 up to N
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       if(Number.isInteger(num)){
        const n=(num/15).toFixed()>(num/15)?(num/15).toFixed()-1:(num/15).toFixed()
           while(i<n){ //s1 (15 continuous number m ek number 15 s divisible hota h)--> toh loop 15 num k liye ek baar run kregi
              process.stdout.write(`${(15*(i+1))} `);
              i++
           }
        //    while(i<num){  //s2
        //     if((i+1)%15==0)
        //       process.stdout.write(`${(i+1)} `);
        //       i++
        //    }

        // approach-3 got after watching video
        // time complexity O(1) --> Mathslogic -- wahi n goh 15 s divisible number h toh 15(1+2+...+n)
        sum=15*(n(n+1))
}
       else
           console.log('Please input a number');
    
       process.stdout.write('\n')

})*/


/*//Find the sum of all odd numbers up to N
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       let sum=0
       if(Number.isInteger(num)){
           while(i<(num>>>1)){ //s1 
              sum+=2*i+1
              i++
           }
        //    while(i<num){  //s2
        //     if(((i+1)%2) !== 0)
        //         sum+=i+1
        //     i++
        //    }
}
       else
           console.log('Please input a number');
    
       process.stdout.write(`${sum}\n`)

})*/


/*//Print the cubes of numbers from 1 to N
   process.stdin.addListener('data',(arg)=>{
       let num=+arg.toString()
       let i=0
       if(Number.isInteger(num)){
           while(i<num){ 
               process.stdout.write(`${(i+1)**3} `)
               i++
           }
}
       else
           console.log('Please input a number');
    
       process.stdout.write(`\n`)

})*/


/*//Print only the numbers that are both even and perfect squares*/
   process.stdin.addListener('data',(arg)=>{
       let [num1,,num2]=arg.toString().split(' ')
       num2=+num2
    //    let i=num1-1
         if(Number.isInteger(num2)){
        //    while(i<num2){
        //      if((i+1)%2==0 && (i+1)**(1/2)%1==0) 
        //        process.stdout.write(`${(i+1)} `)
        //        i++
        //    }
        //approach-2 (got after watching video)
        let i=0
        function getNumOfEvenPS(num){
        let numOfPS=(num**(1/2)) >>> 0  //number of  perfect square from 1 to num
        let numOfEvenPS=( numOfPS >>> 1) //number of even perfect square from 1 to num
        return numOfEvenPS
        } 
        const numEvenPsNum1=getNumOfEvenPS(num1-1)
        const numEvenPsNum2=getNumOfEvenPS(num2)
        while(i<(numEvenPsNum2-numEvenPsNum1))//will run for number of even perfect square from num1 to num2 only
        {
            process.stdout.write(`${(2*(numEvenPsNum1+i+1))**2} `)
            i++
        }
}
       else
           console.log('Please input in form of "x to y"');
    
       process.stdout.write(`\n`)

})
