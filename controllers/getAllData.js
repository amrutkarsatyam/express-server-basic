import { startups } from '../data/data.js'
export const getAllData=(req, res) => {
    console.log(req.query);
    let filteredData = startups
    const { industry, country, continent, is_seeking_funding, has_mvp}=req.query;
    if(industry){
        filteredData=filteredData.filter((ele)=>{
            return ele.industry.toLowerCase()===industry.toLowerCase();
        })
    }
    if(country){
        filteredData=filteredData.filter((ele)=>{
            return ele.country.toLowerCase()===country.toLowerCase();
        })
    }
    if(is_seeking_funding){
        filteredData=filteredData.filter((ele)=>{
            return String(ele.is_seeking_funding)===(is_seeking_funding);
        })
    }
    if(has_mvp){
        filteredData=filteredData.filter((ele)=>{
            return String(ele.has_mvp)===has_mvp;
        })
    }
    if(continent){
        filteredData=filteredData.filter((ele)=>{
            return ele.continent.toLowerCase()===continent.toLowerCase();
        })
    }   
    res.json(filteredData) 
}

/*
Challenge:
1. When a user hits the /api endpoint with query params, filter the data so 
we only serve objects that meet their requirements. 
     
The user can filter by the following properties:
  industry, country, continent, is_seeking_funding, has_mvp

Test Cases

/api?industry=renewable%20energy&country=germany&has_mvp=true
  Should get the "GreenGrid Energy" object.

/api?industry=renewable%20energy&country=germany&has_mvp=false
  Should not get any object

/api?continent=asia&is_seeking_funding=true&has_mvp=true
  should get for objects with IDs 3, 22, 26, 29
*/