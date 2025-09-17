import express from 'express';
import { createUser, getUsers, removeUser,modifiedUser } from './model.js';

export const getAll = async (req: express.Request, res: express.Response) => {
    try {
        const data = await getUsers();
        res.status(200)
            .type("application/json")
            .send(data);
    }catch(error) {
        res.status(500).type("application/json").send({error: "Users request failed"});
    }
    
}

export const addUser = async (req: express.Request, res: express.Response) => {
    const newUser = req.body;
    try{
        const user = await createUser(newUser);
        res.status(201).type("application/json").send(user);
    } catch (error) {
        res.status(500).type("application/json").send("Nem sikerült létrehozni az újn felhasználót!");
    }
}

export const deleteUser = async (req: express.Request, res: express.Response) => {
    const id = parseInt(req.params.id!);
    const result = await removeUser(id)

    if(result) res.status(200).type("application/json").send({message:"Sikeres törlés."});
    else res.status(500).type("application/json").send({message:"A törlés sikertelen volt"});
}

export const updateUser = async (req: express.Request, res: express.Response) =>{
    const updateUser = req.body
    const id = parseInt(req.params.id!);
    try{
        const user = await modifiedUser(id,updateUser)
        res.status(201).type("application/json").send(user);
    }catch(error){
        res.status(500).type("application/json").send("Nem sierült módosítani a felhasználó adatai!");
    }
}
