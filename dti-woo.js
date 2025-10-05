//สร้างโมดูลแบบ ESModule
export let info1 = 'Hi'
 
export const info2 = 'Hello'
 
export function displayHey(){
    console.log('Hey')
}
 
export const total = (n1, n2) => {
    return n1 + n2
}
 
// export default function showHello(){
//     console.log('Hello')
// }
 
export default () => {
    console.log('Hello')
}