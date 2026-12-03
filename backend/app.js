const express = require("express")
const cors = require("cors")
const path = require("path")
const {notFound, errorHandler} = require("./middleware/errorHandler")

const {routes: authRoutes} = require("./Routes/auth.routes")
const {routes: userRoutes} = require("./Routes/user.routes")
const {routes: adminUserRoutes} = require("./Routes/adminUser.routes")
const {routes: seatRoutes} = require("./Routes/seat.routes")
const {routes: resourceRoutes} = require("./Routes/resource.routes")
const {routes: offerRoutes} = require("./Routes/offer.routes")
const {routes: reservationRoutes} = require("./Routes/reservation.routes")
const {routes: adminReservationRoutes} = require("./Routes/adminReservation.routes")
const {routes: adminAllocationRoutes} = require("./Routes/adminAllocation.routes")
const {routes: examWindowRoutes} = require("./Routes/examWindow.routes")
const {routes: messageRoutes} = require("./Routes/message.routes")
const {routes: recommendRoutes} = require("./Routes/recommend.routes")

const app = express()
// the React app runs on another port while we develop, so the browser needs this permission
app.use(cors({origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"}))
app.use(express.json()) // we are sending json data from client

// simple route to check that the server is running
app.get("/api/health", (req, res) => {
    res.status(200).send({message: "Atlas Room API is running"})
})

// every route file is mounted here once. Nobody needs to edit this file again
app.use("/api/auth", authRoutes)
app.use("/api/users", userRoutes)
app.use("/api/admin/users", adminUserRoutes)
app.use("/api/resources", seatRoutes) // the seat map route first, then the general resource routes
app.use("/api/resources", resourceRoutes)
app.use("/api/reservations", offerRoutes) // offer and waitlist routes first, then the general reservation routes
app.use("/api/reservations", reservationRoutes)
app.use("/api/admin/reservations", adminReservationRoutes)
app.use("/api/admin", adminAllocationRoutes)
app.use("/api/exam-windows", examWindowRoutes)
app.use("/api/messages", messageRoutes)
app.use("/api/recommendations", recommendRoutes)

// the built React app (frontend/dist, made by npm run build) is served as static files
const distFolder = path.join(__dirname, "..", "frontend", "dist")
app.use(express.static(distFolder))

// every other address gets index.html and React Router shows the right page (e.g. a refresh on /my-bookings)
app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/assets/")) {
        return next()
    }
    res.sendFile(path.join(distFolder, "index.html"))
})

// these two must stay last
app.use("/api", notFound)
app.use(errorHandler)

module.exports = {app}
