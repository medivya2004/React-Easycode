// 1 to 10 print all numbers using for, of, map, filter

// let arr =[1,2,3,4,5,6,7,8,9,10]

// for(let i=0;i<arr.length;i++)
// {
//     console.log(arr[i])
// }



// let arr =[1,2,3,4,5,6,7,8,9,0]

// let result = arr.map((value,index,cur_arr)=>{
//     return value*2
// })

// console.log(result)




// forEach return undefined

// let arr =[1,2,3,4,5,6,7,8,9,0]

// let colors =["red","blue","green","yellow","pink"]

// let result = colors.forEach((value,index,cur_arr)=>{
//     return(value)
// })

// console.log(result)



// let arr =[1,2,3,4,5,6,7,8,9,0]

// let result = arr.map((value,index,cur_arr)=>{
//     return value ===3
// })

// console.log(result)



// let fruits =["apple","banana","grapes","mango","orange","kiwi"]

// let ret = fruits.map((fruits,index,cur_arr)=>{
//     return fruits
// })

// console.log(ret);



// negative numbers from array using for, of, map, filter
// let arr =[-1,2,-100,,4,-36,-34,7,7823,-3634,9823,-238,2323,8923]

// let negative =[]
// for(let i=0; i<arr.length; i++)
// {
//     if(arr[i]<0)
//     {
//         negative.push(arr[i])
//     }
// }

// console.log(negative);




// let arr =[]
// let ret = arr.filter((values,index,cur_arr)=>
// {
//     if(values<0)
//     {
//         return values
//     }
// })

// console.log(ret);




// let colors =["red","blue","green","yellow","pink"]

// let res = colors.filter((val1)=>
// {
//     return val1 === "blue"
// })

// console.log(res);




 let colors =["red","blue","green","yellow","pink"]
 let arr =[]
 let negative = arr.filter((value)=>
 {
    if(value<0)
    {
        return value
    }
 })

 console.log(negative);
 
