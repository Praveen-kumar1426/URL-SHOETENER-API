// import {validateUserToken} from '../utils/token.js'

// /**
//  *
//  * @param {import("express").Request} req
//  * @param {import("express").Response} res
//  * @param {import("express").NextFunction} next
//  */

// export function authenticationMiddleware(req,res,next){
//   const authHeader = req.headers['authorization']

//   if(!authHeader) return next()

//     if(!authHeader.startsWith('Bearer')) 
//       return res.status(400).json({error: 'Authorization header must start with Bearer'})

//         const [_,token]  = authHeader.split('') 

//          const payload = validateUserToken(token)

//          req.user = payload

//          next()

// }


import { validateUserToken } from "../utils/token.js";

export function authenticationMiddleware(req, res, next) {
  const tokenHeader = req.headers["authorization"];

  if (!tokenHeader) {
    return next(); // guest request allowed but req.user undefined
  }

  if (!tokenHeader.startsWith("Bearer ")) {
    return res
      .status(400)
      .json({ error: "authorization header must start with Bearer" });
  }

  const token = tokenHeader.split(" ")[1];

  const payload = validateUserToken(token);

  if (!payload) {
    return res.status(401).json({ error: "invalid token" });
  }

  req.user = payload;

  next();
}

export function ensureAuthenticated(req,res,next){
  if(!req.user || !req.user.id){
    return res
      .status(401)
      .json({ error: "you must be logged in to access this resource" });
  }
  next()
}
