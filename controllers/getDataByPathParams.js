import { startups } from '../data/data.js'
export const getDataByPathParams = (req, res) => {
    console.log(req.params)
    const allowedFields = ['country', 'continent', 'industry']
    const { field, term } = req.params;
    let i = 0
    allowedFields.forEach((af) => {
        if (field.toLowerCase() === af.toLowerCase()) i++;
    })
    // if(i==0){
    //     res.status(404)
    //     console.log('NO DATA')
    //     res.json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
    //     //use res.json only once======= else error in terminal
    // }
    // if(i==0){
    //     res.status(404)
    //     console.log('NO DATA')
    //     return res.json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
    // }


    if (!allowedFields.includes(field)) {
        return res.status(400).json({ message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
    }

    /*
    Challenge:
    1. If the client’s 'field' is not supported, serve this object:
    {message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" }
    2. Chain in the .status(<code>) method to set a status code.
    What status code should you set?
    3. You might run into an error! Find a solution!
    
    hint.md for help!
    */


    const filteredData = startups.filter(ele => {
        return term.toLowerCase() === ele[field].toLowerCase();
    })
    console.log(filteredData)
    res.status(200).json(filteredData)
}
/*
Challenge:
1. Add a new route which accepts GET requests to /api/<field>/<term>.
2. Filter the data based on the path params.
3. Serve the filtered data.

For now, don’t worry that using some fields will trigger an error.

** The functionality **
Get all startups in a given country via api/country/<country name>
Get all startups in a given continent via api/continent/<continent name>
Get all startups in a given industry via api/industry/<industry name>

**Test Cases** 

These should work:
  api/country/india
  api/continent/europe
  api/industry/ai

This will throw an error - but that's fine!
    api/has_mvp/true

*/
