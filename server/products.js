import express from 'express'
const productRoute = express.Router();

productRoute.get("/",(req,res)=>{
    res.send([


        {
        id:1,
        tittle: 'fancy dress ',
        category: 'women wear',
        price: 3000
       },


        {
        id:2,
        tittle:'casual wear',
        category:'mens wear',
        price: 4000
       },


 {
        id:3,
        tittle:'kids collection',
        category:'kids wear',
        price: 2500
       },

       {
        id:4,
        tittle:'jewllary wear',
        category:'jewllary wear',
        price: 6000
       },


 {
        id:5,
        tittle:'make up',
        category:'make up',
        price: 4000
       },




    ])
})






















