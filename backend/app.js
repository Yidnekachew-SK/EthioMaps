const express = require("express");
const passport_jwt = require('./middleware/passport-jwt');
const passport_local = require('./middleware/passport');
const cors = require('cors');
const methodOverride = require('method-override');
const path = require("path");

const authRouter = require('./routes/authRoutes');
const fileRouter = require("./routes/fileRoutes");
const mapRouter = require("./routes/mapRoutes");
const adminRouter = require("./routes/adminRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: ['http://localhost:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'file-name']
}));

app.use(passport_jwt.initialize());
app.use(passport_local.initialize());

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/", authRouter);
app.use("/files", fileRouter);
app.use("/map", mapRouter);
app.use("/admin", adminRouter)

app.listen(PORT, (error) => {
    if (error) {
        console.log(error);
    }
    console.log(`Server listening on port ${PORT}!`);
});
