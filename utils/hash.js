import {randomBytes, createHmac} from 'crypto'


export function hashPasswordWithSalt(password,UserSalt = undefined){
    const salt =UserSalt ?? randomBytes(16).toString("hex");

     const hashedPassword = createHmac("sha256", salt)
       .update(password)
       .digest("hex");

       return {salt , password: hashedPassword}
}