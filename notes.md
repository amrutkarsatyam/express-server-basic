use includes method to check if ele in arr
use res.json only once
res.status().json()

  if (!allowedFields.includes(field)) {
    return res.status(400).json({message: "Search field not allowed. Please use only 'country', 'continent', 'industry'" })
  }
