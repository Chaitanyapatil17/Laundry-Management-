import Customer from '../models/customerModel.js';
import multer from 'multer'
import path from 'path'
import fs from 'fs'
//nodemailer

export const addCustomer = (req, res) => {const { name, phone, address,image,email } = req.body;
    
if (!name || !phone)  {
    return res.status(400).json({ error: "Name and Phone required" });}

    Customer.create({ name, phone, address }, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Customer added!", id: result.insertId });
    });
};

export const getCustomers = (req, res) => {
    Customer.getAll((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
    
};

const storing_img=multer.diskStorage({
    destination:(req,file,cb)=>{
        const uploadDir='./upload/';
        if(!isFinite.existsSync(uploadDir)){
            fs.mkdirSync(uploadDir);

        }
        cb(null,uploadDir);

    },
    filename:(req,file,cb)=>{
        const uniqueName=Date.now()+Math.round(Math.random()*1E9)+path.extname(file.originalname);
        cb(null,uniqueName);
    }


},

)
const fileFilter=(req,file,cb)=>{
    const allowTypes='/jpeg|png|jpg/';
    const extname=allowTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype=allowTypes.test(file.mimetype)
    
}
 export const upload =multer({
        storage:storage,
        limits:{fileSize:5*1024*1024},
        fileFilter:fileFilter
    });