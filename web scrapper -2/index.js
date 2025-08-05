const axios =require('axios');
const cheerio = require('cheerio');
const express = require('express');
const app = express();
axios('https://www.theguardian.com/us')
  .then(response => {
    const html = response.data;
    console.log(html);
    const $ = cheerio.load(html);
    const articles = [];
    $('.dcr-1555ajk',html).each(function(){
       const title= $(this).text();
       const link = $(this).find('a').attr('href');
       articles.push({
         title,link
       });
    })
    console.log(articles);
    // const data = [];
    
    // $('.profile-card').each((index, element) => {
    //   const name = $(element).find('.name').text().trim();
    //   const bio = $(element).find('.bio').text().trim();
    //   const skills = $(element).find('.skills').text().trim();
      
    //   data.push({ name, bio, skills });
    // });
    
    // app.get('/profiles', (req, res) => {
    //   res.json(data);
    // });
  })
  .catch(console.error);
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});