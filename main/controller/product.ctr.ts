import type { NextFunction, Request, Response } from "express"
import { Product } from "../model/product.model.js"
import type { CreateProductDto, UpdateProductDto } from "../dto/product.dto.js"
import { CustomErrorHandler } from "../utils/custom-error-handler.js"


Product.sync({force: false})
export const getAllProducts = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const products = await Product.findAll()
        res.status(200).json(products)
    } catch (error: any) {
        next(error)
    }
}

export const addProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {title, description,quantity, price, categoryId,extra} = req.body as CreateProductDto;

        const existingProduct = await Product.findOne({where: {title}});
        if(existingProduct){
            throw CustomErrorHandler.BadRequest("Product already exists");
        }
        const adminId = req.user?.id;
        await Product.create({title, description, price,quantity, categoryId,extra,adminId});

        res.status(201).json({ message: "Product added" });
    } catch (error: any) {
        next(error);
    }
}

export const getOneProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params
        const newId = Number(id as string)
        const foundedProduct = await Product.findByPk(newId)
          if(!foundedProduct){
            throw CustomErrorHandler.NotFound("Product not found")
        }
        res.status(200).json(foundedProduct)
    } catch (error: any) {
        next(error)
    }
}

export const updateProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params;
        const {title, description, price,quantity, categoryId} = req.body as UpdateProductDto
        const newId = Number(id as string);
        const foundedProduct = await Product.findByPk(newId);
        if(!foundedProduct){
            throw CustomErrorHandler.NotFound("Product not found");
        }
        
        await foundedProduct.update(req.body as UpdateProductDto);

        res.status(200).json({ message: "Product updated" });
    } catch (error: any) {
        next(error);
    }
};


export const deleteProduct = async(req: Request, res: Response, next: NextFunction) => {
    try {
           const {id} = req.params

        const newId = Number(id as string)
        const foundedProduct = await Product.findByPk(newId)
        if(!foundedProduct){
            throw CustomErrorHandler.NotFound("Product not found")
        }
        await Product.destroy({where: {id: newId}})
        res.status(200).json({
            message: "Product deleted"
        })
    } catch (error: any) {
        next(error)
    }
}