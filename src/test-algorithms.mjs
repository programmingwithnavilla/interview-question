import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const md=readFileSync('topics/03-algorithms.md','utf8').replaceAll('\r','')
const snippets=[...md.matchAll(/```js\n([\s\S]+?)\n```/g)].map(m=>m[1])
const {binary,range,sorted,rank,mergeSort,rotated,intervals,quick,insertion,twoSum,longest,coins,countSum,insertAt,minRotated,countingSort,colors,moveZeros,products,kadane,consecutive,brackets,reverseList,lis}=Function(
 snippets.join('\n;\n')+'\nreturn {binary,range,sorted,rank,mergeSort,rotated,intervals,quick,insertion,twoSum,longest,coins,countSum,insertAt,minRotated,countingSort,colors,moveZeros,products,kadane,consecutive,brackets,reverseList,lis}'
)()
const eq=assert.deepEqual
eq(brackets('([)]'),false)
eq(brackets('([]{})'),true)
eq(brackets('('),false)
eq(reverseList({v:1,next:{v:2,next:null}}),{v:2,next:{v:1,next:null}})
eq(lis([3,1,2,2,5]),3)
eq(consecutive([100,4,200,1,3,2]),4)
eq(kadane([-4,-2,-9]),-2)
eq(products([2,0,4]),[0,8,0])
eq(products([2,0,0]),[0,0,0])
eq(sorted,[1,2,10])
eq(rank([{id:2,score:5},{id:3,score:6},{id:1,score:5}]).map(x=>x.id),[3,1,2])
for(let n=0;n<40;n++){
 const list=Array.from({length:n},(_,i)=>((17*i+n)%11)-5)
 const ref=[...list].sort((a,b)=>a-b)
 const values=list.map(Math.abs)
 eq(countingSort(values),[...values].sort((a,b)=>a-b))
 const flags=values.map(x=>x%3)
 eq(colors([...flags]),flags.sort())
 eq(moveZeros([...values]),values.filter(Boolean).concat(values.filter(x=>!x)))
 for(const sort of [mergeSort,quick,insertion])eq(sort([...list]),ref)
 const uniq=[...new Set(ref)]
 for(let x=-6;x<=6;x++){
   eq(range(ref,x),[ref.indexOf(x),ref.lastIndexOf(x)])
   eq(insertAt(ref,x),ref.filter(v=>v<x).length)
   const i=binary(ref,x)
   if(ref.includes(x))eq(ref[i],x)
   else eq(i,-1)
   for(let p=0;p<=uniq.length;p++){
    const a=uniq.slice(p).concat(uniq.slice(0,p))
    eq(rotated(a,x),a.indexOf(x))
    eq(minRotated(a),uniq[0])
   }
   let count=0
   for(let j=0;j<n;j++){
    let sum=0
    for(let k=j;k<n;k++){sum+=list[k];if(sum===x)count++}
   }
   eq(countSum(list,x),count)
 }
}
eq(intervals([[5,8],[1,6],[2,3],[10,12]]),[[1,8],[10,12]])
eq(intervals([]),[])
eq(twoSum([3,3],6),[0,1])
eq(twoSum([3],6),[])
eq(longest('abba'),2)
eq(longest(''),0)
eq(coins([1,3,4],6),2)
eq(coins([2],3),-1)
console.log(snippets.length,'algorithm snippets passed')
