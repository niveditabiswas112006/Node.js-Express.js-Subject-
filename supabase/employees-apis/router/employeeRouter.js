const express=require('express');
const Employee=require('../models/Employee');

const router=express.Router();

router.get('/', async (request,response)=>{
        const employees=await Employee.findAll();
        response.status(200).json(employees);
});

router.get('/:id',async(request,response)=>{
    try{
        const employee=await Employee.findById(request.params.id);
        if(!employee){
            return response.status(404).json({message:'Employee not found'});
        }
        else{
            response.status(200).json(employee);
        }
    } catch (error) {
        response.status(500).json({message:error.message});
    }
});

router.post('/',async(request,response)=>{
    try{
        const employee=await Employee.create(request.body);
        response.status(201).json(employee);
    } catch (error) {
        response.status(500).json({message:error.message});
    }
});

router.put('/:id',async(request,response)=>{
    try{
        const employee=await Employee.findByIdAndUpdate(request.params.id,request.body,{new:true});
        if (!employee){
            return response.status(404).json({message:'Employee not found'});
        }
        else{
            response.status(200).json({message:'Employee updated successfully'});
        }
    } catch (error) {
        response.status(500).json({message:error.message});
    }
});

router.delete('/:id',async (request,response)=>{
    try{
        const employee=await Employee.findByIdAndDelete(request.params.id);
        if(!employee){
            return response.status(404).json({message:'Employee not found'});
        }
        else{
            response.status(200).json({message:'Employee deleted successfully'});
        }
    } catch (error) {
        response.status(500).json({message:error.message});
    }
});

module.exports = router;