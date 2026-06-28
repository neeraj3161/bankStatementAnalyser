const fs = require("fs");
const readLine = require("readline");
const pdfJsLib = require("pdfjs-dist");
const { log } = require("console");


async function readPdf(filePath)
{

    console.log(filePath);
    const data = new Uint8Array(fs.readFileSync(filePath));

    try{
        //below returns the loading task object which loads the pdf in the background
        const loadingTask = pdfJsLib.getDocument({data});

        let loadedRawContent = '';

        //promise represents a value that will be available later
        const pdf = await loadingTask.promise;

        console.log(`Number of pages: ${pdf.numPages}`);

        const totalPages = pdf.numPages;

        let extractedText = "";

        for(let pageNum =1; pageNum<= totalPages; pageNum++)
        {

            const page = await pdf.getPage(pageNum);
            const content = await page.getTextContent();

            // console.log(content.items.map(item=>item.str).join(" "));

            loadedRawContent += content.items.map(item=>item.str).join(" ");

            
        }

        const regex =/(\d{2}\/\d{2}\/\d{4})(.*?)(\d[\d,]*\.\d{2})/gs;
         console.log(loadedRawContent.match(regex))

         // extract only amount and aggregate

         //remove any credited amount
         const reqResult = loadedRawContent.match(regex).filter(c=>!c.includes('+'));
         //find amounts

         const amountRegex = /[\d,]+\.\d{2}/g;
         console.log(reqResult.join(" ").match(amountRegex));
        const allAmount =reqResult.join(" ").match(amountRegex).map(c=>parseFloat(c.replace(/,/g,"")));
        console.log(allAmount)
        const sum = allAmount.reduce((total, amount) => total + parseFloat(amount),0);
        console.log(sum);
        

console.log(sum);
    }
    catch(err){
        console.log('something went wrong', err);
    
    }
}

readPdf("/Users/neerajtripathi/Desktop/Projects/bankStatementAnalyser/May2026_Billedstatements_2338_07-06-26_11-06.pdf")