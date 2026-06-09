


 export const catchErr =(err,res) =>{
    res.jeson({
        err:err.message
    })
}


///red colour//
 export const err =(arg,res) =>{
    res.jeson({
        error:"arg"
    })
} 
/// orange color// 
  export const warnig =(arg,res) =>{
    res.jeson({
        warn:"arg"
    })
}
 export const sucess=(err,res) =>{
    res.jeson({
        succes:"arg"
    })
}


////arg means arrguments 




