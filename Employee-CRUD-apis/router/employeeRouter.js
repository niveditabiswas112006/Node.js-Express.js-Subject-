const express = require('express');
const Employee = require('../models/Employee');

const router = express.Router();

router.get('/', async (request,response)=>{
    try{
        const employees=await Employee.find();
        response.status(200).send(employees);
    } catch (error) {
        response.status(500).send({message:error.message});
    }
});

router.get('/:id',async(request,response)=>{
    try{
        const employee=await Employee.findById(request.params.id);
        if(!employee){
            return response.status(404).send({message:'Employee not found'});
        }
        else{
            response.status(200).send(employee);
        }
    } catch (error) {
        response.status(500).send({message:error.message});
    }
});

router.post('/',async(request,response)=>{
    try{
        const {name,email,role,department,salary}=request.body;
        const newEmployee={
            name,
            email,
            role, 
            department,
            salary
        };
        const employee=new Employee(newEmployee);
        await employee.save();
        response.status(201).send(employee);
    } catch (error) {
        response.status(500).send({message:error.message});
    }
});

router.put('/:id',async(request,response)=>{
    try{
        const employee=await Employee.findByIdAndUpdate(request.params.id,request.body,{new:true});
        if (!employee){
            return response.status(404).send({message:'Employee not found'});
        }
        else{
            response.status(200).json({message:'Employee updated successfully'});
        }
    } catch (error) {
        response.status(500).send({message:error.message});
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
        response.status(500).send({message:error.message});
    }
});

module.exports = router;