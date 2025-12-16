const express=require('express');
const app=express();
app.use(express.json());

const hotels=[
    { id: 1, name: 'The Taj Mahal Palace', location: 'Mumbai, Maharashtra', rating: 4.8, pricePerNight: 12000 },
    { id: 2, name: 'The Leela Palace', location: 'New Delhi, Delhi', rating: 4.7, pricePerNight: 9500 },
    { id: 3, name: 'ITC Grand Chola', location: 'Chennai, Tamil Nadu', rating: 4.6, pricePerNight: 8800 },
    { id: 4, name: 'JW Marriott', location: 'Pune, Maharashtra', rating: 4.5, pricePerNight: 7500 },
    { id: 5, name: 'The Oberoi Udaivilas', location: 'Udaipur, Rajasthan', rating: 4.9, pricePerNight: 18000 },
    { id: 6, name: 'Novotel', location: 'Hyderabad, Telangana', rating: 4.4, pricePerNight: 6700 },
    { id: 7, name: 'Radisson Blu', location: 'Bengaluru, Karnataka', rating: 4.3, pricePerNight: 6200 },
    { id: 8, name: 'Lemon Tree Premier', location: 'Goa', rating: 4.1, pricePerNight: 5400 },
    { id: 9, name: 'The Park Hotel', location: 'Kolkata, West Bengal', rating: 4.0, pricePerNight: 4800 },
    { id: 10, name: 'Vivanta by Taj', location: 'Guwahati, Assam', rating: 4.2, pricePerNight: 6000 }
]

app.get('/',(request,response)=>{
    response.send('Welcome To International Hotels');
});

app.get('/hotels',(request,response)=>{
    response.send(hotels);
});

app.get('/hotels/:id',(request,response)=>{
    try{
        const hotel=hotels.find((hotel)=>hotel.id===parseInt(request.params.id));

        if(!hotel){
            response.status(404).json({message:'hotel Not Found'});
        }
        else{
            response.send(hotel);
        }
    } catch (error) {
        response.status(505).json({message:'Internal Server Error'});
    }
});

app.post('/hotels',(request,response)=>{
    try{
        const{id,name,location,rating,pricePerNight}=request.body;
        const newhotel={
            id:hotels.length+1,
            name:name,
            location:location,
            rating:rating,
            pricePerNight:pricePerNight
        };
        hotels.push(newhotel);
        response.status(201).send({message:'Hotel Added Successfully', newhotel});
    } catch (error){
        response.status(500).json({message:'Internal Server Error'});
    }
});

app.put('/hotels/:id',(request,response)=>{
    try{
        const hotel=hotels.find((hotel)=>hotel.id===parseInt(request.params.id));
        if(!hotel){
            response.status(404).json({message:'Hotel Not Found'});
        }
        else{
            hotel.name=request.body.name;
            hotel.location=request.body.location;
            hotel.rating=request.body.rating;
            hotel.pricePerNight=request.body.pricePerNight;
            response.status(200).json({message:'Hotel Added Successfully',hotel});
        }
    } catch (error) {
        response.status(500).json({message:'Internal Server Error'});
    }
});

app.delete('/hotels/:id',(request,response)=>{
    try{
        const hotelIndex=hotels.findIndex((hotel)=>hotel.id===parseInt(request.params.id));
        if(hotelIndex===-1){
            response.status(404).json({message:'Hotel Not Found'});
        }
        else{
            hotels.splice(hotelIndex,1);
            response.status(200).json({message:'hotel Deleted Successfully'});
        }
    } catch (error) {
        response.status(500).json({message:'Internal Server Error'});
    }
});

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});
