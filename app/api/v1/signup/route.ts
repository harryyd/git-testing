import { NextRequest , NextResponse } from "next/server";



export function GET (req : NextRequest) {
    console.log(" signup api get called ") ;

    return NextResponse.json({message : " this is signup get api "}) ;
} 

export function POST ( req : NextRequest ) {

    const data =  req.json() ; 

    console.log(data  , " dwklfj") ;
    
    console.log(" signup api called ") ;  
    console.log(req  , "sdfbgn") ; 
    return NextResponse.json({message : " this is signup post api "}) ;
}