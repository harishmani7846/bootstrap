const http = require("http");
const fs = require("fs");
const querystring = require("querystring");

const server = http.createServer(function(req, res) {

    // Load Home Page
    if (req.method === "GET" && req.url === "/") {

        fs.readFile("index.html", function(err, data) {

            if (err) {
                res.writeHead(500);
                res.end("Error loading page");
                return;
            }

            res.writeHead(200, { "Content-Type": "text/html" });
            res.write(data);
            res.end();
        });
    }

    // EMI Calculation
    else if (req.method === "POST" && req.url === "/emicalculator") {

        let body = "";

        req.on("data", function(chunk) {
            body += chunk.toString();
        });

        req.on("end", function() {

            let data = querystring.parse(body);

            let amount = parseFloat(data.amount);
            let rate = parseFloat(data.rate);
            let time = parseFloat(data.time);

            let monthlyRate = rate / (12 * 100);
            let months = time * 12;

            let emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
                      (Math.pow(1 + monthlyRate, months) - 1);

            res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });

            res.write(`
            <html>
            <head>
            <meta charset="UTF-8">
            <title>Loan EMI Result</title>

            <style>
            body{
                background: linear-gradient(135deg,#5f9cff,#7b4b94);
                height:100vh;
                display:flex;
                justify-content:center;
                align-items:center;
                font-family:Arial;
            }

            .card{
                background:white;
                padding:40px;
                border-radius:15px;
                text-align:center;
                box-shadow:0 10px 25px rgba(0,0,0,0.2);
            }

            .result{
                font-size:30px;
                color:green;
                margin:20px 0;
            }

            button{
                padding:10px 20px;
                background:#5a4fcf;
                color:white;
                border:none;
                border-radius:6px;
                cursor:pointer;
            }
            </style>

            </head>

            <body>

            <div class="card">
            <h2>Loan EMI Result</h2>

            <div class="result">
            ₹ ${emi.toFixed(2)}
            </div>

            <a href="/"><button>Back</button></a>

            </div>

            </body>
            </html>
            `);

            res.end();
        });
    }

});

server.listen(3000, function() {
    console.log("Server running at http://localhost:3000");
});
