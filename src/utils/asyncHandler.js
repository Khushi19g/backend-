const asyncHandler = (requestHandler) => {
  (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err)) 
  }
}







export{asyncHandler}
//wrapper function bna rhe h jo har jo jagah use hoga (by try catch)
// const asyncHandler = (fn) => async(req,res,next)=>{
//     try{
//         await fn(req,res,next) }
//     catch(error){
//         res.status(err.code || 500).json({
//             success:false,
//             message:error.message 
//         })
//     }
// }