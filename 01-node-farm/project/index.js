const fs = require("fs");
const http = require("http");
const url = require("url");
const slugify = require("slugify");

// modules :
const replaceTemplate = require("./modules/replaceTemplate");

///////////////////////////////////////////
// Files :
// 1). blocking synchronous way :
// const textIn = fs.readFileSync("./txt/input.txt", "utf-8");
// console.log(textIn);
// const textOut = `This is what we know about the avocado : ${textIn}.\nCreated on ${Date.now()}`;
// fs.writeFileSync("./txt/output.txt", textOut);
// console.log("File written!");
// 2). Non blocking asynchronous way :
// fs.readFile("./txt/start.txt", "utf-8", (err, data1) => {
//   if (err) return console.log("ERROR! 💥");
//   fs.readFile(`./txt/${data1}`, "utf-8", (err, data2) => {
//     console.log(data2);
//     fs.readFile(`./txt/append.txt`, "utf-8", (err, data3) => {
//       console.log(data3);
//       fs.writeFile("./txt/final.txt", `${data2}\n${data3}`, "utf-8", (err) => {
//         console.log("Your file has been written 😊");
//       });
//     });
//   });
// });
// console.log("Will read file");

///////////////////////////////////////////
// Server :
///////////////////////////////////////////
// Read templates and data

const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  "utf-8",
);
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  "utf-8",
);
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  "utf-8",
);
const data = fs.readFileSync(`${__dirname}/dev-data/data.json`, "utf-8");
const dataObj = JSON.parse(data);

const slugs = dataObj.map((el) => slugify(el.productName, { lower: true }));
console.log(slugs);

console.log(slugify("fresh avocados", { lower: true }));

///////////////////////////////////////////
// Server

const server = http.createServer((req, res) => {
  const { pathname, query } = url.parse(req.url, true);

  // Overview page
  if (pathname === "/" || pathname === "/overview") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
    });

    const cardsHtml = dataObj
      .map((product) => replaceTemplate(tempCard, product))
      .join("");

    const output = tempOverview.replace("{%PRODUCT_CARDS%}", cardsHtml);

    res.end(output);
  }

  // Product detail page
  else if (pathname === "/product") {
    const product = dataObj.find((el) => el.id === Number(query.id));

    if (!product) {
      res.writeHead(404, {
        "Content-Type": "text/html; charset=utf-8",
      });
      return res.end("<h1>Product not found!</h1>");
    }

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
    });

    const output = replaceTemplate(tempProduct, product);
    res.end(output);
  }

  // API
  else if (pathname === "/api") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
    });

    res.end(data);
  }

  // Not found
  else {
    res.writeHead(404, {
      "Content-Type": "text/html; charset=utf-8",
    });
    res.end("<h1>Page not found!</h1>");
  }
});

server.listen(8000, "127.0.0.1", () => {
  console.log("Listening to requests on port 8000");
});
