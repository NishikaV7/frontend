//async

const {readFile,writeFile}=require ("fs")
console.log("1")
writeFile('./simple/first.txt','i changed my text',(error,result) =>{
    if(error){
        return 
    }

console.log("2")
})
readFile('./simple/first.txt','utf-8',(error,result) =>{
    if(error){
        console.log(error)
        return 
    }
    console.log("3")

})
console.log("4")

// const {readFileSync,writeFileSync} =require('fs')
// console.log("1")

// const read =readFileSync('./simple/first.txt','utf-8')

// console.log("2")
// writeFileSync('./simple/first.txt','nothing',{flag:'a'})
// console.log("3")
// writeFileSync('./simple/second.txt','second file',{flag:'a'})
// console.log("4")
