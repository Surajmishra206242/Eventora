
const mongoose=require('mongoose');
require('dotenv').config();
const Event=require('./models/Event');

const sampleEvents=[
{title:'Music Fest 2026',description:'Live concert with top artists.',date:'2026-06-15',time:'07:00 PM',location:'Delhi',price:999,image:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200'},
{title:'Tech Conference',description:'Latest trends in AI and Web Development.',date:'2026-07-10',time:'10:00 AM',location:'Bangalore',price:1499,image:'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200'},
{title:'Startup Meetup',description:'Networking event for founders.',date:'2026-08-05',time:'05:00 PM',location:'Mumbai',price:499,image:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200'}
];

mongoose.connect(process.env.MONGO_URL).then(async()=>{
const count=await Event.countDocuments();
if(count===0){
 await Event.insertMany(sampleEvents);
 console.log('Sample events inserted');
}else{
 console.log('Events already exist');
}
process.exit();
});
