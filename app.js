const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const users = require("./models/user.js");
const ejsMate = require("ejs-mate"); 
const Ride = require("./models/ride.js");
const review = require("./models/review.js");

// const Review = require("./models/review.js");
// const { createReview, getRideReviews } = require("./ controllers/reviewController.js");


app.engine('ejs', ejsMate);       
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());


main().then(() =>{
    console.log("Connection Established");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/shareit');
}







app.use(express.static(path.join(__dirname, "public")));

app.get("/login" ,(req,res) =>{
    res.render("login.ejs");
} )

app.get("/home", async (req, res) => {
  try {
    const reviews = await review
      .find({ status: "published" })
      .sort({ createdAt: -1 })
      .limit(6)
      .lean()

    res.render("home.ejs", { users, reviews }); // pass reviews (array), not the model
  } catch (err) {
    console.error("Error fetching reviews:", err);
    res.render("home.ejs", { users, reviews: [] });
  }
});

app.get("/check", (req,res) =>{
    res.render("check.ejs");
})
app.get("/verify", (req, res) => {
  // if you currently have `users`, pass it as `user`
  res.render("verify.ejs", { user: users });
});


app.get("/home/find-ride",async(req,res) =>{
    res.render("create.ejs",  { user: users });
})

app.post("/create-trip", async (req, res) => {
  try {
    const data = req.body;
    data.isVehicleBooked = data.isVehicleBooked === "true"; // Convert string to boolean
    const newRide = new Ride(data);
    await newRide.save();
    res.redirect("/home"); // or render success page
  } catch (error) {
    console.error("Error creating trip:", error);
    res.status(500).send("Error creating trip");
  }
});


// Offer Ride Page (Display all rides)
app.get("/home/offer-ride", async (req, res) => {
  const rides = await Ride.find().sort({ date: 1 }).lean();
  res.render("offerride", { rides });
});

app.get("/home/offer-ride/join-ride" , async(req,res) =>{
  res.send("Wait for User to Accept Your request");
})





app.post("/login", (async(req, res) => {
    const { fullName, email, phone, password } = req.body;
    let newlist = new users({
        fullName,
        email,
        phone,
        password
    })
    await  newlist.save();
    res.redirect("/home");
    

   
}));


//review


app.get('/home/review', (req, res) => {
  res.render('review.ejs');
});


app.post('/reviews', async (req, res) => {
    const revie = req.body;
    const newriview = new review(revie);
    await newriview.save();
        res.redirect("/home");
});



// router.get("/:rideId", getRideReviews);
// router.post("/:rideId", createReview);







app.get("/" , (req,res) =>{
    res.send("Hello world")
})
app.listen(3000 , () => {
    console.log("App is listening to port 3000");
})