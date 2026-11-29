import User from "../models/User";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";

// Strip the bcrypt password hash before a user document is sent in a
// response. (The User schema also has a toJSON/toObject transform that
// deletes `password`; this is explicit defence-in-depth at the controller.)
const safeUser = (user: any) => {
  if (!user) return user;
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.password;
  return obj;
};

export const signup = async (req:any,res:any)=>{

try{

const user=await User.create(req.body);

res.json({
token:generateToken(user.id),
user: safeUser(user)
});

}catch{

res.status(500).json({message:"Signup Failed"});

}

};

export const login=async(req:any,res:any)=>{

const {email,password}=req.body;

const user:any=await User.findOne({email});

if(!user){
return res.status(400).json({message:"Invalid Credentials"});
}

const ok=await bcrypt.compare(password,String(user.password));

if(!ok){
return res.status(400).json({message:"Invalid Credentials"});
}

res.json({
token:generateToken(user.id),
user: safeUser(user)
});

};

export const me=async(req:any,res:any)=>{

const user=await User.findById(req.user.id);

res.json(safeUser(user));

};
