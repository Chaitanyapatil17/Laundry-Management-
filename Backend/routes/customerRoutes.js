import express from 'express';
import { addCustomer, getCustomers, upload } from '../controllers/customerController.js';
const router = express.Router();
router.post('/', addCustomer);
router.get('/', getCustomers);
router.post('/',)
router.post('/',upload.single('image'),addCustomer);
export default router;