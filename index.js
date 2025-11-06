const express = require("express");
const app = express();
const port = 3005;
const db = require('./models')

const OnlineRouter = require('./routes/online')
const MemberRouter = require('./routes/member')
const MembershiptypeRouter = require('./routes/membershiptype')
const PaymentRouter = require('./routes/payment')

app.use(express.json());

app.use("/api/Online", OnlineRouter),
app.use("/api/Member/:id", MemberRouter),
app.use("/api/Membershiptype", MembershiptypeRouter),
app.use("/api/Payment", PaymentRouter),

  app.get("/", (req, res) => {
    res.send("Successful");
  });

db.sequelize.sync().then(() => {
  app.listen(port, () => 
    console.log(`Server listening at http://localhost:${port}`)
);
});