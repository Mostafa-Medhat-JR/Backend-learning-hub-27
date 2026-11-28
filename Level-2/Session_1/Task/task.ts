import { it } from "node:test"

type ItemId = number|string
type ItemCategory = "electronics"|"books"|"personal"
enum ItemStatus  {

"LOST","FOUND","RETURNED"

}

let var1:ItemId = "100"
let var2 = 20

interface LostItem {
id:number
,name:string,category:string,status:string,description?:string,reaportedAt:Readonly<string>

}

let lostItem1:LostItem ={
id:1,name:"lost",category:"cat",status:String(ItemStatus.FOUND),reaportedAt:"joijwd"

}

let lostItem2:LostItem ={
id:2,name:"lost2",category:"cat2",status:String(ItemStatus.FOUND),reaportedAt:"joijwd22"

}

function reportItem(name:string,category:string,id:number):LostItem{

    let lost:LostItem = {id,name,category,status:String(ItemStatus.RETURNED),reaportedAt:"jiyhgh"}

    return lost
}

function findItem(items:LostItem [],id:number)

{

const foundItem:LostItem|undefined =items.find((item=>item.id === id ))

return foundItem

}
let arrItems:LostItem[]=[];

for(let i = 1 ;i<10;i++ ){

    if(i%2==0)
       arrItems.push(reportItem("back","cat",i))
    else
               arrItems.push(reportItem("lin","mat",i))


}
let location:[string,number] = ["city",5]
console.log(location)


function handle(id:number|string){
    let ID:unknown 

    if(ID&&typeof ID === "string")
        findItem(arrItems,Number(ID))

       else if(ID&&typeof ID === "number")
       {

        findItem(arrItems,ID)


       }

}

function wrapInResponse<T>(id:number,value:T){

if(findItem(arrItems,id))
    return value

}

//the 7 req i donot really understand or cannot imagine the idea


class RescueTeam {
    readonly teamName: string;


    private reportedItems: LostItem[] = [];

    constructor(teamName:string){
        this.teamName = teamName

    }
    

    addingItem(item: LostItem): void {
        this.reportedItems.push(item);
    }

    display(): void {
        console.log(this.reportedItems);
    }
}